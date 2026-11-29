/* eslint-disable no-unused-vars */
import { Button, Form, Modal, Select, Typography } from "antd";

const GymAdminAddExerciseModal = ({
  isAddModalVisible,
  handleAddModalCancel,
}) => {
  const { Option } = Select;
  const [form] = Form.useForm();

  const handleSave = async (values) => {};

  return (
    <Modal
      open={isAddModalVisible}
      onCancel={() => handleAddModalCancel()}
      footer={null}
      centered
    >
      <p className="text-lg sm:text-xl lg:text-2xl mb-2 font-semibold text-base-color">
        Add New Exercise
      </p>
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          facilities: ["Boost voucher to popular"],
        }}
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        <Typography.Title level={5}>Exercise Name</Typography.Title>
        <Form.Item
          name="exerciseName"
          rules={[
            { required: true, message: "Please select a Exercise Name!" },
          ]}
        >
          <Select
            className="h-10 !outline-none !ring-0 !border-secondary-color"
            placeholder="Select a Exercise Name"
          >
            <Option value="latPullDown">Lat Pull Down</Option>
            <Option value="Dumbell">Dumbell</Option>
            {/* Add other muscle groups as needed */}
          </Select>
        </Form.Item>

        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full h-12 !bg-secondary-color !border-secondary-color !text-primary-color text-base sm:text-lg font-bold"
          >
            Save
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GymAdminAddExerciseModal;
