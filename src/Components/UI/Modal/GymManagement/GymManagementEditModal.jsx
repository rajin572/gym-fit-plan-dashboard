/* eslint-disable react/prop-types */
import { Button, Form, Input, Modal, Typography } from "antd";
import { useEffect } from "react";
import { useUpdateGymMutation } from "../../../../redux/features/gymManagement/gymManagementApi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
const GymManagementEditModal = ({
  isViewModalVisible,
  handleViewCancel,
  currentRecord,
}) => {
  const [form] = Form.useForm();

  const [updateGym] = useUpdateGymMutation();

  useEffect(() => {
    if (currentRecord) {
      form.setFieldsValue(currentRecord);
    }
  }, [currentRecord, form]);

  const handleSave = async (values) => {
    const res = await tryCatchWrapper(
      updateGym,
      { body: values, params: currentRecord._id },
      "Updating Gym..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      handleViewCancel();
    }
    // This should now include the branchs value
  };

  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleViewCancel}
      footer={null}
      centered
      className="lg:!w-[800px]"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        <Typography.Title level={5}>Gym Name</Typography.Title>
        <Form.Item
          name="gym_name"
          rules={[{ required: true, message: "Please input the plan name!" }]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter plan name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Gym Location</Typography.Title>
        <Form.Item
          name="gym_location"
          rules={[
            { required: true, message: "Please input the gym location!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter gym location"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Manager Name</Typography.Title>
        <Form.Item
          name="managerName"
          rules={[
            { required: true, message: "Please input the manager name!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter manager name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Manager Email</Typography.Title>
        <Form.Item
          name="managerEmail"
          rules={[
            { required: true, message: "Please input the Manager Email!" },
            { type: "email", message: "Please enter a valid email!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            type="email"
            placeholder="Enter Manager Email"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Manager Phone</Typography.Title>
        <Form.Item
          name="managerPhoneNumber"
          rules={[
            { required: true, message: "Please input the Manager Phone!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter Manager Phone"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>
        <Typography.Title level={5}>Details</Typography.Title>
        <Form.Item
          name="details"
          rules={[{ required: true, message: "Please input the Details!" }]}
          style={{ fontWeight: "500" }}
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
            Update
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GymManagementEditModal;
