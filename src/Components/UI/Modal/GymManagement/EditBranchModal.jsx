import { Button, Form, Input, Modal, Typography } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useUpdateBranchMutation } from "../../../../redux/features/branch/branchApi";
import { useEffect } from "react";

const EditBranchModal = ({
  isEditModalVisible,
  handleCancle,
  currentBranch,
}) => {
  const [editBranch] = useUpdateBranchMutation();
  const [form] = Form.useForm();

  useEffect(() => {
    if (currentBranch) {
      form.setFieldsValue(currentBranch);
    }
  }, [currentBranch, form]);

  const handleSave = async (values) => {
    const res = await tryCatchWrapper(
      editBranch,
      { body: values, params: currentBranch._id },
      "Adding Branch..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      handleCancle();
    }
  };

  return (
    <Modal
      open={isEditModalVisible}
      onCancel={() => handleCancle()}
      footer={null}
      centered
      width={800}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        {/* Branch Name */}
        <Typography.Title level={5}>Branch Name</Typography.Title>
        <Form.Item
          name="branch_name"
          rules={[{ required: true, message: "Branch name is required" }]}
        >
          <Input
            placeholder="Type your branch"
            className="h-12 border  !text-base-color placeholder:text-gray-600"
          />
        </Form.Item>

        {/* Branch Location */}
        <Typography.Title level={5}>Branch Location</Typography.Title>
        <Form.Item
          name="branch_location"
          rules={[
            {
              required: true,
              message: "Branch location is required",
            },
          ]}
        >
          <Input
            placeholder="Type your branch location"
            className="h-12 border  !text-base-color placeholder:text-gray-600"
          />
        </Form.Item>

        {/* Branch Manager Name */}
        <Typography.Title level={5}>Branch Manager Name</Typography.Title>
        <Form.Item
          name="branchManagerName"
          rules={[{ required: true, message: "Manager name is required" }]}
        >
          <Input
            placeholder="Type branch manager name"
            className="h-12 border  !text-base-color placeholder:text-gray-600"
          />
        </Form.Item>

        {/* Branch Manager Email */}
        <Typography.Title level={5}>Branch Manager Email</Typography.Title>
        <Form.Item
          name="branchManagerEmail"
          rules={[
            {
              required: true,
              message: "Manager email is required",
            },
            {
              type: "email",
              message: "Please enter a valid email",
            },
          ]}
        >
          <Input
            type="email"
            placeholder="Type branch manager email"
            className="h-12 border  !text-base-color placeholder:text-gray-600"
          />
        </Form.Item>

        {/* Branch Manager Phone Number */}
        <Typography.Title level={5}>
          Branch Manager Phone Number
        </Typography.Title>
        <Form.Item
          name="branchManagerPhoneNumber"
          rules={[
            {
              required: true,
              message: "Manager phone is required",
            },
          ]}
        >
          <Input
            placeholder="Type branch manager phone number"
            className="h-12 border  !text-base-color placeholder:text-gray-600"
          />
        </Form.Item>

        {/* Branch Details */}
        <Typography.Title level={5}>Branch Details</Typography.Title>
        <Form.Item
          name="branchDetails"
          rules={[
            {
              required: true,
              message: "Please input branch details!",
            },
          ]}
        >
          <Input.TextArea
            rows={3}
            placeholder="Enter branch details"
            className="!text-base-color placeholder:text-gray-600 border rounded-md"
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

export default EditBranchModal;
