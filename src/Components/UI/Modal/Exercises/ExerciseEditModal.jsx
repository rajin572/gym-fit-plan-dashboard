import {
  Button,
  Form,
  Input,
  Modal,
  Select,
  Steps,
  Typography,
  Upload,
} from "antd";
import { useEffect, useState } from "react";
import { useGetAllEquipmentQuery } from "../../../../redux/features/gymEquipment/gymEquipmentApi";
import { getImageUrl } from "../../../../helpers/config/envConfig";
import { FadeLoader } from "react-spinners";
import { useGetAllMuscleGroupQuery } from "../../../../redux/features/muscelGroup/muscelGroupApi";
import { useGetAllWorkoutTypeQuery } from "../../../../redux/features/workoutType/workoutTypeApi";
import { useGetAllMeasurementQuery } from "../../../../redux/features/measurement/measurementAPi";
import { UploadOutlined } from "@ant-design/icons";
import { useUpdateExerciseMutation } from "../../../../redux/features/GymExercise/GymExerciseApi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";

const ExercisesEditModal = ({
  isEditModalVisible,
  handleEditModalCancel,
  currentRecord,
}) => {
  const [update] = useUpdateExerciseMutation();
  const imageApiUrl = getImageUrl();

  const [imageUrl, setImageUrl] = useState(
    imageApiUrl + "/" + currentRecord?.exerciseImage
  ); // Use this for showing image preview

  const [videoUrl, setVideoUrl] = useState(
    imageApiUrl + "/" + currentRecord?.exerciseVideo // Default video preview URL
  );

  console.log(`${imageApiUrl}/${currentRecord?.exerciseImage}`);

  const [formData, setFormData] = useState({
    image: null,
    name: null,
    instructions: null,
    description: null,
    equipment: null,
    muscleGroup: null,
    workout: null, // Fixed typo: wrokouttype -> workout
    measurement: [],
    exerciseVideo: null,
  });

  const { Step } = Steps;

  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedMeasurements, setSelectedMeasurements] = useState([]);

  const { data, isFetching } = useGetAllEquipmentQuery(
    {
      page: 1,
      limit: 999999,
    },
    {
      skip: !isEditModalVisible || currentStep !== 1,
    }
  );
  const equipments = data?.data?.attributes?.equipment;

  const { data: muscleGroup, isFetching: muscleGroupFetching } =
    useGetAllMuscleGroupQuery(
      {
        page: 1,
        limit: 999999,
      },
      {
        skip: !isEditModalVisible || currentStep !== 2,
      }
    );
  const muscleGroupData = muscleGroup?.data?.attributes?.muscle_group;

  const { data: workoutType, isFetching: workoutTypeFetching } =
    useGetAllWorkoutTypeQuery(
      {
        page: 1,
        limit: 999999,
      },
      {
        skip: !isEditModalVisible || currentStep !== 3,
      }
    );
  const workoutTypeData = workoutType?.data?.attributes?.results;

  const { data: measurementData, isFetching: measurementFetching } =
    useGetAllMeasurementQuery(
      {
        page: 1,
        limit: 999999,
      },
      {
        skip: !isEditModalVisible || currentStep !== 4,
      }
    );
  const measurements = measurementData?.data?.attributes?.data;

  useEffect(() => {
    if (currentRecord) {
      const initialMeasurements =
        currentRecord.measurement?.map((m) => ({
          name: m.name,
          value: Number(m.value) || 1,
          unit: m.unit || "unit",
        })) || [];

      const initialValues = {
        name: currentRecord.name || "",
        description: currentRecord.description || "",
        instructions: currentRecord.instructions || "",
        equipment: currentRecord.equipment?._id || null,
        muscleGroup: currentRecord.muscleGroup?.map((mg) => mg._id) || [],
        workout: currentRecord.workoutType?.map((wt) => wt._id) || [], // Fixed typo
        ...initialMeasurements.reduce((acc, m) => {
          acc[m.name] = m.value;
          return acc;
        }, {}),
      };

      setFormData({
        ...formData,
        ...initialValues,
        measurement: initialMeasurements,
        exerciseVideo: null,
      });

      setImageUrl(imageApiUrl + "/" + currentRecord.exerciseImage);
      setVideoUrl(imageApiUrl + "/" + currentRecord.exerciseVideo);

      setSelectedMeasurements(initialMeasurements.map((m) => m.name));
      form.setFieldsValue(initialValues);
    }
  }, [currentRecord, form]);

  useEffect(() => {
    const measurementsArray = selectedMeasurements.map((name) => {
      const measurement = measurements?.find((m) => m.name === name);
      const existing = formData.measurement.find((m) => m.name === name);
      return {
        name,
        value: existing?.value || measurement?.defaultValue || 1,
        unit: measurement?.unit || "unit",
      };
    });

    setFormData((prev) => ({
      ...prev,
      measurement: measurementsArray,
    }));

    const initialValues = {};
    selectedMeasurements.forEach((name) => {
      const measurement = measurements?.find((m) => m.name === name);
      const existing = formData.measurement.find((m) => m.name === name);
      initialValues[name] = existing?.value || measurement?.defaultValue || 1;
    });

    form.setFieldsValue(initialValues);
  }, [selectedMeasurements, measurements, form]);

  const toggleMeasurement = (name) => {
    setSelectedMeasurements((prev) =>
      prev.includes(name) ? prev.filter((m) => m !== name) : [...prev, name]
    );
  };

  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrevious = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  // Function to handle image change
  const handleImageChange = (info) => {
    if (info.fileList.length > 0) {
      const newImage = info.fileList[0]?.originFileObj;
      setFormData((prev) => ({
        ...prev,
        image: newImage, // Store new image file
      }));

      // Update preview image URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result); // Set preview for image
      };
      reader.readAsDataURL(newImage);
    } else {
      // If image is removed, reset the formData and image preview
      setFormData((prev) => ({
        ...prev,
        image: null,
      }));
      setImageUrl(imageApiUrl + "/" + currentRecord?.exerciseImage); // Show the current image as fallback
    }
  };

  const handleVideoChange = (info) => {
    if (info.fileList.length > 0) {
      const newVideo = info.fileList[0]?.originFileObj;
      setFormData((prev) => ({
        ...prev,
        exerciseVideo: newVideo, // Store new video file
      }));

      // Update preview video URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoUrl(reader.result); // Set preview for video
      };
      reader.readAsDataURL(newVideo);
    } else {
      // If video is removed, reset the formData and video preview
      setFormData((prev) => ({
        ...prev,
        exerciseVideo: null,
      }));
      setVideoUrl(imageApiUrl + "/" + currentRecord?.exerciseVideo); // Show current video as fallback
    }
  };

  const handleFormChange = (changedFields) => {
    const measurementKeys = measurements?.map((m) => m.name) || [];
    const measurementsArray = [...formData.measurement];

    Object.entries(changedFields).forEach(([key, value]) => {
      if (measurementKeys.includes(key)) {
        const measurement = measurements.find((m) => m.name === key);
        const unit = measurement?.unit || "unit";
        const index = measurementsArray.findIndex((m) => m.name === key);
        if (index > -1) {
          measurementsArray[index] = {
            name: key,
            value: Number(value) || 1,
            unit,
          };
        } else {
          measurementsArray.push({
            name: key,
            value: Number(value) || 1,
            unit,
          });
        }
      } else {
        setFormData((prev) => ({
          ...prev,
          [key]: value,
        }));
      }
    });

    setFormData((prev) => ({
      ...prev,
      measurement: measurementsArray,
    }));
  };

  const handleSave = async () => {
    const { image, exerciseVideo, workout, ...rest } = formData;
    const form = new FormData();

    console.log(image);

    if (image) {
      const finalImage = image;
      form.append("image", finalImage);
    }

    // Append the video if present
    if (exerciseVideo) {
      const finalVideo = exerciseVideo;
      form.append("video", finalVideo);
    }

    form.append("data", JSON.stringify({ ...rest, wrokouttype: workout }));

    const res = await tryCatchWrapper(
      update,
      { body: form, params: currentRecord._id },
      "Updating Exercise..."
    );
    if (res?.statusCode === 201) {
      setFormData({
        image: null,
        name: null,
        instructions: null,
        description: null,
        equipment: null,
        muscleGroup: null,
        workout: null,
        measurement: [],
        exerciseVideo: null,
      });
      handleEditModalCancel();
      setCurrentStep(0);
      setSelectedMeasurements([]);
      form.resetFields();
      setImageUrl(null);
      setVideoUrl(null);
    }
  };

  return (
    <Modal
      open={isEditModalVisible}
      onCancel={() => {
        handleEditModalCancel();
        setCurrentStep(0);
        setSelectedMeasurements([]);
        form.resetFields();
        setImageUrl(null);
        setVideoUrl(null);
      }}
      footer={null}
      centered
      width={1000}
    >
      <div>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-secondary-color mb-10">
          Edit Exercise
        </h3>
        <Steps current={currentStep}>
          <Step title="Step 1" />
          <Step title="Step 2" />
          <Step title="Step 3" />
          <Step title="Step 4" />
          <Step title="Step 5" />
          <Step title="Step 6" />
        </Steps>

        <div style={{ marginTop: 20 }}>
          {currentStep === 0 && (
            <Form
              form={form}
              layout="vertical"
              onFinish={handleNext}
              initialValues={formData}
              onValuesChange={(changedValues) =>
                handleFormChange(changedValues)
              }
            >
              <Typography.Title level={5}>Exercise Image</Typography.Title>
              <Form.Item name="image">
                <Upload
                  accept="image/*"
                  maxCount={1}
                  listType="text"
                  customRequest={(options) => {
                    setTimeout(() => {
                      options.onSuccess("ok");
                    }, 1000);
                  }}
                  onChange={handleImageChange} // Handle image change
                  className="!w-full"
                  showUploadList={{
                    showPreviewIcon: false,
                  }}
                >
                  <Button
                    className="w-full !bg-primary-color !text-secondary-color !border-none"
                    icon={<UploadOutlined />}
                  >
                    Upload Exercise Image
                  </Button>
                </Upload>
              </Form.Item>
              <div className="my-4 text-base sm:text-lg lg:text-xl flex flex-col gap-3">
                <Typography.Text className="text-sm text-gray-500">
                  Current Image:
                </Typography.Text>
                <img
                  src={imageUrl} // Display uploaded or current image
                  alt={currentRecord?.name}
                  className="w-40 h-40 rounded"
                />
              </div>

              <Typography.Title level={5}>Exercise Name</Typography.Title>
              <Form.Item
                name="name"
                rules={[
                  {
                    required: true,
                    message: "Please input the exercise name!",
                  },
                ]}
              >
                <Input
                  className="font-medium h-12 !text-base-color placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
                  placeholder="Exercise Name"
                />
              </Form.Item>

              <Typography.Title level={5}>Description</Typography.Title>
              <Form.Item
                name="description"
                rules={[
                  {
                    required: true,
                    message: "Please input the Description!",
                  },
                ]}
              >
                <Input.TextArea
                  rows={4}
                  className="font-medium h-12 !text-base-color placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
                  placeholder="Exercise Description"
                />
              </Form.Item>

              <Typography.Title level={5}>Instruction</Typography.Title>
              <Form.Item
                name="instructions"
                rules={[
                  {
                    required: true,
                    message: "Please input the Instruction!",
                  },
                ]}
              >
                <Input.TextArea
                  rows={4}
                  className="font-medium h-12 !text-base-color placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
                  placeholder="Exercise Instruction"
                />
              </Form.Item>

              <Button
                className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base font-bold"
                type="primary"
                htmlType="submit"
              >
                Next
              </Button>
            </Form>
          )}

          {currentStep === 1 && (
            <Form
              form={form}
              layout="vertical"
              onFinish={handleNext}
              initialValues={formData}
              onValuesChange={(changedValues) =>
                handleFormChange(changedValues)
              }
            >
              {isFetching ? (
                <div className="flex justify-center items-center h-40">
                  <FadeLoader color="#19363D" />
                </div>
              ) : (
                <div>
                  <Typography.Title level={5}>Equipment</Typography.Title>
                  <Form.Item
                    name="equipment"
                    rules={[
                      {
                        required: true,
                        message: "Please select the Equipment!",
                      },
                    ]}
                  >
                    <Select
                      className="!border-secondary-color"
                      placeholder="Select Equipment"
                    >
                      {equipments?.map((equipment) => (
                        <Select.Option
                          key={equipment._id}
                          value={equipment._id}
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={imageApiUrl + equipment.image}
                              alt={equipment.equipmentName}
                              className="w-5 h-auto rounded"
                            />
                            <p>{equipment.equipmentName}</p>
                          </div>
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </div>
              )}

              <Button
                className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base font-bold"
                type="primary"
                htmlType="submit"
              >
                Next
              </Button>
              <Button
                className="w-fit h-9 !bg-primary-color !border-secondary-color !text-secondary-color text-base font-bold"
                style={{ marginLeft: 10 }}
                onClick={handlePrevious}
              >
                Back
              </Button>
            </Form>
          )}
          {currentStep === 2 && (
            <Form
              form={form}
              layout="vertical"
              onFinish={handleNext}
              initialValues={formData}
              onValuesChange={(changedValues) =>
                handleFormChange(changedValues)
              }
            >
              {muscleGroupFetching ? (
                <div className="flex justify-center items-center h-40">
                  <FadeLoader color="#19363D" />
                </div>
              ) : (
                <div>
                  <Typography.Title level={5}>Muscle Group</Typography.Title>
                  <Form.Item
                    name="muscleGroup"
                    rules={[
                      {
                        required: true,
                        message: "Please select the Muscle Group!",
                      },
                    ]}
                  >
                    <Select
                      mode="multiple"
                      className="!border-secondary-color"
                      placeholder="Select Muscle Group"
                    >
                      {muscleGroupData?.map((muscle) => (
                        <Select.Option key={muscle._id} value={muscle._id}>
                          <div className="flex items-center gap-2">
                            <img
                              src={imageApiUrl + muscle.mgImage}
                              alt={muscle.mgName}
                              className="w-5 h-auto rounded"
                            />
                            <p>{muscle.mgName}</p>
                          </div>
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </div>
              )}

              <Button
                className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base font-bold"
                type="primary"
                htmlType="submit"
              >
                Next
              </Button>
              <Button
                className="w-fit h-9 !bg-primary-color !border-secondary-color !text-secondary-color text-base font-bold"
                style={{ marginLeft: 10 }}
                onClick={handlePrevious}
              >
                Back
              </Button>
            </Form>
          )}
          {currentStep === 3 && (
            <Form
              form={form}
              layout="vertical"
              onFinish={handleNext}
              initialValues={formData}
              onValuesChange={(changedValues) =>
                handleFormChange(changedValues)
              }
            >
              {workoutTypeFetching ? (
                <div className="flex justify-center items-center h-40">
                  <FadeLoader color="#19363D" />
                </div>
              ) : (
                <div>
                  <Typography.Title level={5}>Workout Type</Typography.Title>
                  <Form.Item
                    name="workout"
                    rules={[
                      {
                        required: true,
                        message: "Please select the Workout Type!",
                      },
                    ]}
                  >
                    <Select
                      mode="multiple"
                      className="!border-secondary-color"
                      placeholder="Select Workout Type"
                    >
                      {workoutTypeData?.map((workout) => (
                        <Select.Option key={workout._id} value={workout._id}>
                          <div className="flex items-center gap-2">
                            <img
                              src={imageApiUrl + workout.image}
                              alt={workout.name}
                              className="w-5 h-auto rounded"
                            />
                            <p>{workout.name}</p>
                          </div>
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </div>
              )}

              <Button
                className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base font-bold"
                type="primary"
                htmlType="submit"
              >
                Next
              </Button>
              <Button
                className="w-fit h-9 !bg-primary-color !border-secondary-color !text-secondary-color text-base font-bold"
                style={{ marginLeft: 10 }}
                onClick={handlePrevious}
              >
                Back
              </Button>
            </Form>
          )}
          {currentStep === 4 && (
            <div className="">
              <Typography.Title level={5} className="mb-4">
                Select Measurement (Multiple)
              </Typography.Title>

              {measurementFetching ? (
                <div className="flex justify-center items-center h-40">
                  <FadeLoader color="#19363D" />
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center mb-4 gap-1">
                    {measurements?.map((m) => {
                      const selected = selectedMeasurements?.includes(m.name);
                      return (
                        <span
                          key={m._id}
                          onClick={() => toggleMeasurement(m.name)}
                          className={`px-4 py-2 font-semibold border cursor-pointer ${
                            selected
                              ? "bg-secondary-color text-white border-secondary-color"
                              : "bg-gray-200 text-secondary-color border border-transparent"
                          }`}
                        >
                          {m.name}
                        </span>
                      );
                    })}
                  </div>

                  <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleNext}
                    initialValues={formData}
                    onValuesChange={(changedValues) =>
                      handleFormChange(changedValues)
                    }
                  >
                    {selectedMeasurements.length === 0 && (
                      <Typography.Text>
                        Please select at least one measurement above.
                      </Typography.Text>
                    )}
                    {selectedMeasurements.map((name) => {
                      const measurement = measurements?.find(
                        (m) => m.name === name
                      );
                      const measurementItem = formData.measurement.find(
                        (m) => m.name === name
                      );
                      const inputValue =
                        measurementItem?.value ||
                        measurement?.defaultValue ||
                        1;

                      return (
                        <Form.Item
                          key={name}
                          name={name}
                          label={`${name} (${measurement?.unit || "unit"})`}
                          initialValue={inputValue}
                          rules={[
                            {
                              required: true,
                              message: `Please enter ${name.toLowerCase()}`,
                            },
                            {
                              pattern: /^[0-9]+$/,
                              message: "Please enter a valid number",
                            },
                          ]}
                        >
                          <Input
                            placeholder={`Enter ${name.toLowerCase()} in ${
                              measurement?.unit || "unit"
                            }`}
                            className="border border-gray-300 rounded p-2 text-lg"
                          />
                        </Form.Item>
                      );
                    })}

                    <div className="mt-3">
                      {selectedMeasurements.length > 0 && (
                        <Button
                          className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base font-bold"
                          type="primary"
                          htmlType="submit"
                        >
                          Next
                        </Button>
                      )}

                      <Button
                        className="w-fit h-9 !bg-primary-color !border-secondary-color !text-secondary-color text-base font-bold"
                        style={{ marginLeft: 10 }}
                        onClick={handlePrevious}
                      >
                        Back
                      </Button>
                    </div>
                  </Form>
                </div>
              )}
            </div>
          )}
          {currentStep === 5 && (
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSave}
              initialValues={formData}
              onValuesChange={(changedValues) =>
                handleFormChange(changedValues)
              }
              className="!w-full"
            >
              <Typography.Title level={5}>Exercise Video</Typography.Title>
              <Form.Item name="exerciseVideo">
                <Upload
                  accept="video/*"
                  maxCount={1}
                  listType="text"
                  customRequest={(options) => {
                    setTimeout(() => {
                      options.onSuccess("ok");
                    }, 1000);
                  }}
                  onChange={handleVideoChange} // Handle video change
                  className="!w-full"
                >
                  <Button
                    className="w-full !bg-primary-color !text-secondary-color !border-none"
                    icon={<UploadOutlined />}
                  >
                    Upload Exercise Video
                  </Button>
                </Upload>
              </Form.Item>
              <div className="my-4 text-base sm:text-lg lg:text-xl flex flex-col gap-3">
                <Typography.Text className="text-sm text-gray-500">
                  Current Video:
                </Typography.Text>
                <video
                  autoPlay
                  controls
                  controlsList="nodownload"
                  src={videoUrl} // Display uploaded or current video
                  className="w-80 rounded"
                ></video>
              </div>
              <Button
                className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base font-bold"
                type="primary"
                htmlType="submit"
              >
                Save
              </Button>
              <Button
                className="w-fit h-9 !bg-primary-color !border-secondary-color !text-secondary-color text-base font-bold"
                style={{ marginLeft: 10 }}
                onClick={handlePrevious}
              >
                Back
              </Button>
            </Form>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ExercisesEditModal;
