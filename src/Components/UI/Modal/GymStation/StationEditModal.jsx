import { useState, useEffect } from "react";
import { Form, Input, Button, Steps, Select, Modal, Typography } from "antd";
import { useGetAllGymQuery } from "../../../../redux/features/gymManagement/gymManagementApi";
import { FadeLoader } from "react-spinners";
import { useGetAllBranchByGymIDQuery } from "../../../../redux/features/branch/branchApi";
import { useGetAllExerciseQuery } from "../../../../redux/features/GymExercise/GymExerciseApi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useUpdateStationMutation } from "../../../../redux/features/station/StationApi";

const { Step } = Steps;

const EditGymStation = ({
  isAddModalVisible,
  handleEditModalCancel,
  currentRecord,
}) => {
  const [form] = Form.useForm();
  const [editStation] = useUpdateStationMutation();

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    stationNumber: null,
    stationName: null,
    description: null,
    gym: null,
    branch: null,
    exercise: null,
  });

  useEffect(() => {
    if (isAddModalVisible && currentRecord) {
      setFormData({
        stationNumber: currentRecord.stationNumber || "",
        stationName: currentRecord.stationName || "",
        description: currentRecord.description || "",
        gym: currentRecord.gym?._id || null,
        branch: currentRecord.branch?._id || null,
        exercise: currentRecord.exercise?._id || null,
      });
      setCurrentStep(0); // reset step if needed
    }
  }, [currentRecord, isAddModalVisible]);

  const { data: allGym, isFetching: gymFetching } = useGetAllGymQuery(
    {
      page: 1,
      limit: 999999,
    },
    {
      skip: !isAddModalVisible || currentStep !== 1, // Skip fetching if modal is not visible
      refetchOnMountOrArgChange: true,
    }
  );
  const allGymData = allGym?.data?.attributes?.gyms;

  const { data: allBranch, isFetching: branchFetching } =
    useGetAllBranchByGymIDQuery(
      {
        page: 1,
        limit: 999999,
        id: formData?.gym,
      },
      {
        skip: !isAddModalVisible || currentStep !== 1 || !formData?.gym, // Skip fetching if modal is not visible
        refetchOnMountOrArgChange: formData?.gym ? true : false, // Refetch when gym changes
      }
    );
  const allBranchData = allBranch?.data?.attributes?.branch;

  const { data: allExercise, isFetching: exerciseFetching } =
    useGetAllExerciseQuery(
      {
        page: 1,
        limit: 999999,
      },
      {
        skip: !isAddModalVisible || currentStep !== 2, // Skip fetching if modal is not visible
        refetchOnMountOrArgChange: true,
      }
    );
  const allExerciseData = allExercise?.data?.exercises;

  // Reset form data after saving
  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrevious = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  const handleFormChange = (changedFields) => {
    setFormData({
      ...formData,
      ...changedFields,
    });
  };

  const handleSave = async () => {
    const res = await tryCatchWrapper(
      editStation,
      { body: formData, params: currentRecord?._id },
      "Adding Exercise..."
    );

    if (res?.statusCode === 201) {
      setFormData({
        stationNumber: null,
        stationName: null,
        description: null,
        gym: null,
        branch: null,
        exercise: null,
      });
      setCurrentStep(0);
      form.resetFields();
      handleEditModalCancel();
    }
  };

  useEffect(() => {
    form.setFieldsValue(formData);
  }, [formData, form]);

  return (
    <Modal
      open={isAddModalVisible}
      onCancel={() => handleEditModalCancel()}
      footer={null}
    >
      <div>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-secondary-color mb-10">
          Edit Station
        </h3>
        <Steps current={currentStep}>
          <Step title="Step 1" />
          <Step title="Step 2" />
          <Step title="Step 3" />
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
              <Typography.Title level={5}>Station Number</Typography.Title>
              <Form.Item
                name="stationNumber"
                rules={[
                  {
                    required: true,
                    message: "Please input the station number!",
                  },
                ]}
              >
                <Input
                  placeholder="Enter station number"
                  value={formData.stationNumber}
                  className="font-medium h-12  !text-base-color  placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
                />
              </Form.Item>

              <Typography.Title level={5}>Station Name</Typography.Title>
              <Form.Item
                name="stationName"
                rules={[
                  { required: true, message: "Please input the station name!" },
                ]}
              >
                <Input
                  placeholder="Enter station name"
                  value={formData.stationName}
                  className="font-medium h-12  !text-base-color  placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
                />
              </Form.Item>

              <Typography.Title level={5}>Description</Typography.Title>
              <Form.Item
                name="description"
                rules={[
                  { required: true, message: "Please input the description!" },
                ]}
              >
                <Input.TextArea
                  placeholder="Enter description"
                  rows={4}
                  value={formData.description}
                  className="font-medium h-12  !text-base-color  placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
                />
              </Form.Item>

              <Button
                className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base  font-bold"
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
              <Typography.Title level={5}>Gym</Typography.Title>
              {gymFetching ? (
                <div className="flex justify-center items-center">
                  <FadeLoader color="#19363D" />
                </div>
              ) : (
                <Form.Item
                  name="gym"
                  rules={[
                    { required: true, message: "Please select the gym!" },
                  ]}
                >
                  <Select
                    className="h-10 !outline-none !ring-0 !border-secondary-color"
                    value={formData.gym}
                    placeholder="Select a gym"
                    onChange={(value) =>
                      handleFormChange({ gym: value, branch: null })
                    }
                  >
                    {allGymData?.map((gym) => (
                      <Select.Option key={gym._id} value={gym._id}>
                        {gym.gym_name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}

              <Typography.Title level={5}>Branch</Typography.Title>
              {branchFetching ? (
                <div className="flex justify-center items-center">
                  <FadeLoader color="#19363D" />
                </div>
              ) : (
                <Form.Item
                  name="branch"
                  rules={[
                    { required: true, message: "Please select the branch!" },
                  ]}
                >
                  <Select
                    className="h-10 !outline-none !ring-0 !border-secondary-color"
                    value={formData.branch}
                    disabled={!formData.gym} // Disable if gym is not selected
                    placeholder="Select a branch"
                    onChange={(value) => handleFormChange({ branch: value })}
                  >
                    {allBranchData?.map((branch) => (
                      <Select.Option key={branch._id} value={branch._id}>
                        {branch.branch_name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}

              <Button
                className="w-fit h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base  font-bold"
                type="primary"
                htmlType="submit"
              >
                Next
              </Button>
              <Button
                className="w-fit h-9 !bg-primary-color !border-secondary-color !text-secondary-color text-base  font-bold"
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
              onFinish={handleSave}
              initialValues={formData}
              onValuesChange={(changedValues) =>
                handleFormChange(changedValues)
              }
            >
              <Typography.Title level={5}>Exercise</Typography.Title>
              {exerciseFetching ? (
                <div className="flex justify-center items-center">
                  <FadeLoader color="#19363D" />
                </div>
              ) : (
                <Form.Item
                  name="exercise"
                  rules={[
                    { required: true, message: "Please select the exercise!" },
                  ]}
                >
                  <Select
                    className="h-10 !outline-none !ring-0 !border-secondary-color"
                    value={formData.exercise}
                    placeholder="Select an exercise"
                    onChange={(value) => handleFormChange({ exercise: value })}
                  >
                    {allExerciseData?.map((exercise) => (
                      <Select.Option key={exercise._id} value={exercise._id}>
                        {exercise.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}

              <div className="flex flex-col gap-2">
                <Button
                  className="w-full h-9 !bg-secondary-color !border-secondary-color !text-primary-color text-base  font-bold"
                  type="primary"
                  htmlType="submit"
                >
                  Save
                </Button>
                <Button
                  className="w-full h-9 !bg-primary-color !border-secondary-color !text-secondary-color text-base  font-bold"
                  onClick={handlePrevious}
                >
                  Back
                </Button>
              </div>
            </Form>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default EditGymStation;
