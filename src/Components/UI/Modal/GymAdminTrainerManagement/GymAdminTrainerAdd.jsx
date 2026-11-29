import { Button, Form, Input, Modal, Typography } from "antd";
import { useAddUserMutation } from "../../../../redux/features/user/userApi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import Cookies from "js-cookie";
import { decodedToken } from "../../../../utils/jwt";

const GymAdminAddTrainer = ({ isAddModalVisible, handleAddModalCancel }) => {
  const [form] = Form.useForm();
  const token = Cookies.get("gym_fit_plan_accessToken");
  const userData = decodedToken(token);
  const [addTrainer] = useAddUserMutation();

  const handleSave = async (values) => {
    const res = await tryCatchWrapper(
      addTrainer,
      { body: { ...values, role: "trainer", branch: userData?.branch } },
      "Adding Trainer..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      handleAddModalCancel();
    }
  };

  return (
    <Modal
      open={isAddModalVisible}
      onCancel={() => handleAddModalCancel()}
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
        <h3 className="text-2xl font-semibold mb-4">Add New Trainer</h3>
        <Typography.Title level={5}>Trainer Name</Typography.Title>
        <Form.Item
          name="userName"
          rules={[
            { required: true, message: "Please input the Trainer  Name!" },
          ]}
        >
          <Input
            placeholder="Enter Trainer  Name"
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
            Save
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GymAdminAddTrainer;
