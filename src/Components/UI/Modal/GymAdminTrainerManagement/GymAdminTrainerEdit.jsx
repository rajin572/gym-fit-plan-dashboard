import { Button, Form, Input, Modal, Typography } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useEffect } from "react";
import { useUpdateProfileMutation } from "../../../../redux/features/profile/profileApi";

const GymAdminEditTrainer = ({
  currentRecord,
  isEditModalVisible,
  handleEditModalCancel,
}) => {
  const [form] = Form.useForm();
  const [updateGymAdminTrainer] = useUpdateProfileMutation();

  // Pre-populate the form if `currentRecord` exists
  useEffect(() => {
    if (currentRecord) {
      form.setFieldsValue({
        fullName: currentRecord.fullName,
        email: currentRecord.email,
        phoneNumber: currentRecord.phoneNumber || "",
        aboutme: currentRecord.aboutme || "",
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
      updateGymAdminTrainer,
      { body: fromData },
      "Updating Trainer..."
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
      className="lg:!w-[600px]"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        <h3 className="text-2xl font-semibold mb-4">
          {currentRecord ? "Update Trainer" : "Add New Trainer"}
        </h3>

        <Typography.Title level={5}>Trainer Name</Typography.Title>
        <Form.Item
          name="fullName"
          rules={[
            { required: true, message: "Please input the Trainer Name!" },
          ]}
        >
          <Input
            placeholder="Enter Trainer Name"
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

        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full h-12 !bg-secondary-color !border-none !border-secondary-color !text-primary-color text-base sm:text-lg font-bold"
          >
            {currentRecord ? "Save Changes" : "Add Trainer"}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GymAdminEditTrainer;
