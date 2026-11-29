import { Button, Form, Input, Modal, Typography, Select } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useGetAllTrainerQuery } from "../../../../redux/features/trainer/tarinerApi";
import { FadeLoader } from "react-spinners";
import { useEffect } from "react";
import { useUpdateProfileMutation } from "../../../../redux/features/profile/profileApi";

const { Option } = Select;

const GymAdminEditTrainee = ({
  isEditModalVisible,
  handleEditModalCancel,
  currentRecord,
}) => {
  const [form] = Form.useForm();

  const { data, isFetching } = useGetAllTrainerQuery({
    page: 1,
    limit: 99999,
  });

  const trainerData = data?.data;

  const [updateGymAdminTrainne] = useUpdateProfileMutation();

  // Pre-populate the form if currentRecord exists (i.e., for editing)
  useEffect(() => {
    if (currentRecord) {
      form.setFieldsValue({
        fullName: currentRecord.fullName,
        email: currentRecord.email,
        phoneNumber: currentRecord.phoneNumber,
        address: currentRecord.address,
        aboutme: currentRecord.aboutme,
        newTrainer: currentRecord.trainerId,
      });
    }
  }, [currentRecord, form]);

  const handleSave = async (values) => {
    const fromData = new FormData();

    fromData.append(
      "data",
      JSON.stringify({ ...values, userId: currentRecord?._id })
    );

    // Update existing admin if currentRecord is passed
    const res = await tryCatchWrapper(
      updateGymAdminTrainne,
      { body: fromData },
      "Updating Trainee..."
    );

    if (res.statusCode === 200) {
      form.resetFields();
      handleEditModalCancel();
    }
  };

  return (
    <Modal
      open={isEditModalVisible}
      onCancel={() => handleEditModalCancel()}
      footer={null}
      centered
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        <h3 className="text-2xl font-semibold mb-4">
          {currentRecord ? "Edit Trainee" : "Add New Trainee"}
        </h3>

        <Typography.Title level={5}>Full Name</Typography.Title>
        <Form.Item
          name="fullName"
          rules={[{ required: true, message: "Please input the Full Name!" }]}
        >
          <Input
            placeholder="Enter Full Name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Email</Typography.Title>
        <Form.Item
          name="email"
          rules={[{ required: true, message: "Please input the Email!" }]}
        >
          <Input
            type="email"
            placeholder="Enter Email"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Phone</Typography.Title>
        <Form.Item
          name="phoneNumber"
          rules={[
            { required: true, message: "Please input the Phone Number!" },
          ]}
        >
          <Input
            placeholder="Enter Phone Number"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Address</Typography.Title>
        <Form.Item
          name="address"
          rules={[{ required: true, message: "Please input the Address!" }]}
        >
          <Input
            placeholder="Enter Address"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Details</Typography.Title>
        <Form.Item
          name="aboutme"
          rules={[{ required: true, message: "Please input the Details!" }]}
        >
          <Input.TextArea
            rows={4}
            placeholder="Enter Details"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Assigned Trainer</Typography.Title>
        {isFetching ? (
          <div className="flex justify-center items-center py-10">
            <FadeLoader color="#19363D" />
          </div>
        ) : (
          <Form.Item
            name="newTrainer"
            rules={[{ required: true, message: "Please select a Trainer!" }]}
          >
            <Select
              className="h-10 !outline-none !ring-0 !border-secondary-color"
              placeholder="Select a Trainer"
            >
              {trainerData?.map((trainer) => (
                <Option key={trainer._id} value={trainer._id}>
                  {trainer?.fullName}
                </Option>
              ))}
            </Select>
          </Form.Item>
        )}

        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full h-12 !bg-secondary-color !border-none !border-secondary-color !text-primary-color text-base sm:text-lg font-bold"
          >
            {currentRecord ? "Save Changes" : "Add Trainee"}{" "}
            {/* Dynamic button text */}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GymAdminEditTrainee;
