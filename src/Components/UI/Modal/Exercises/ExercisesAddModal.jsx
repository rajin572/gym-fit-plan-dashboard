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
import { useAddExerciseMutation } from "../../../../redux/features/GymExercise/GymExerciseApi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";

const ExercisesAddModal = ({ isAddModalVisible, handleAddModalCancel }) => {
  const [addExercise] = useAddExerciseMutation();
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

  const [videoUrl, setVideoUrl] = useState(null);
  const { data, isFetching } = useGetAllEquipmentQuery(
    {
      page: 1,
      limit: 999999,
    },
    {
      skip: !isAddModalVisible || currentStep !== 1,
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
        skip: !isAddModalVisible || currentStep !== 2,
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
        skip: !isAddModalVisible || currentStep !== 3,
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
        skip: !isAddModalVisible || currentStep !== 4,
      }
    );

  const measurements = measurementData?.data?.attributes?.data;

  const [selectedMeasurements, setSelectedMeasurements] = useState([]);

  const toggleMeasurement = (name) => {
    setSelectedMeasurements((prev) =>
      prev.includes(name) ? prev.filter((m) => m !== name) : [...prev, name]
    );
  };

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

  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrevious = () => {
    setCurrentStep((prevStep) => prevStep - 1);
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
      setVideoUrl(null); // Show current video as fallback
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
    console.log("formData", formData);
    const { image, exerciseVideo, workout, ...rest } = formData;
    const finalImage = image?.fileList?.[0]?.originFileObj;
    const video = exerciseVideo?.fileList?.[0]?.originFileObj;

    const form = new FormData();
    form.append("image", finalImage);
    form.append("video", video);
    form.append("data", JSON.stringify({ ...rest, wrokouttype: workout }));

    const res = await tryCatchWrapper(
      addExercise,
      { body: form },
      "Adding Exercise..."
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
      handleAddModalCancel();
    }
  };

  const imageApiUrl = getImageUrl();
  return (
    <Modal
      open={isAddModalVisible}
      onCancel={() => handleAddModalCancel()}
      footer={null}
      centered
      width={1000}
    >
      <div>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-secondary-color mb-10">
          Add New Exercise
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
              <Form.Item
                name="image"
                rules={[
                  {
                    required: true,
                    message: "Please input the exercise image!",
                  },
                ]}
              >
                <Upload
                  accept="image/*"
                  maxCount={1}
                  listType="picture"
                  customRequest={(options) => {
                    setTimeout(() => {
                      options.onSuccess("ok");
                    }, 1000);
                  }}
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
              <Form.Item
                name="exerciseVideo"
                rules={[
                  {
                    required: true,
                    message: "Please upload the exercise video!",
                  },
                ]}
                className="!w-full"
              >
                <Upload
                  maxCount={1}
                  accept="video/*"
                  customRequest={(options) => {
                    setTimeout(() => {
                      options.onSuccess("ok");
                    }, 1000);
                  }}
                  listType="picture"
                  onChange={handleVideoChange} // Handle video change
                  className="!w-full"
                >
                  <div className="!w-full px-10 rounded-xl cursor-pointer h-40 flex items-center justify-center border border-dashed border-secondary-color">
                    <Button
                      className="w-full !bg-primary-color !text-secondary-color !border-none"
                      icon={<UploadOutlined />}
                    >
                      Upload Exercise Video
                    </Button>
                  </div>
                </Upload>
              </Form.Item>
              <div className="my-4 text-base sm:text-lg lg:text-xl flex flex-col gap-3">
                <Typography.Text className="text-sm text-gray-500">
                  Current Video:
                </Typography.Text>
                {videoUrl && (
                  <video
                    autoPlay
                    controls
                    controlsList="nodownload"
                    src={videoUrl} // Display uploaded or current video
                    className="w-80 rounded"
                  ></video>
                )}
              </div>
              <Button
                className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base font-bold"
                type="primary"
                htmlType="submit"
              >
                Add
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

export default ExercisesAddModal;
