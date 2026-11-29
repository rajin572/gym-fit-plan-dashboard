/* eslint-disable react/prop-types */
import { Button, Form, Input, Modal, Typography } from "antd";
import { useResetPasswordAdminMutation } from "../../../redux/features/auth/authApi";
import tryCatchWrapper from "../../../utils/tryCatchWraper";

const ResetPasswordModal = ({
  isResetModalVisible,
  handleCancel,
  currentRecord,
}) => {
  console.log("currentRecord", currentRecord);
  const [form] = Form.useForm();
  const [resetPassword] = useResetPasswordAdminMutation();

  const handleSave = async (values) => {
    const res = await tryCatchWrapper(
      resetPassword,
      { body: { password: values.confirmPassword }, params: currentRecord.id },
      "Updating Password... "
    );

    if (res.statusCode === 200) {
      form.resetFields();
      handleCancel();
    }
  };
  return (
    <Modal
      open={isResetModalVisible}
      onCancel={() => {
        handleCancel();
        form.resetFields();
      }}
      footer={null}
      centered
      className="lg:!w-[500px]"
    >
      <p className="text-lg sm:text-xl lg:text-2xl mb-2 font-semibold text-base-color">
        Reset Password for {currentRecord.name}
      </p>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        <Typography.Title level={5}>Password</Typography.Title>
        <Form.Item
          name="password"
          rules={[{ required: true, message: "Password is required!" }]}
          style={{ fontWeight: "500" }}
        >
          <Input.Password
            placeholder="Enter Password"
            className="font-medium h-12 !text-lg"
          />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          rules={[
            { required: true, message: "Confirm Password is required" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Password does not match!"));
              },
            }),
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input.Password
            placeholder="Enter Confirm Password"
            className="font-medium h-12 !text-lg"
          />
        </Form.Item>

        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full h-12 !bg-secondary-color !text-primary-color !text-lg"
          >
            Save
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ResetPasswordModal;
