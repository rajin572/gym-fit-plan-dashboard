import { Button, Form, Input, Modal, Typography, Select } from "antd";
import { useAddUserMutation } from "../../../../redux/features/user/userApi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useGetAllTrainerQuery } from "../../../../redux/features/trainer/tarinerApi";
import { FadeLoader } from "react-spinners";

const { Option } = Select;

const GymAdminAddTrainee = ({ isAddModalVisible, handleAddModalCancel }) => {
  const [form] = Form.useForm();

  const { data, isFetching } = useGetAllTrainerQuery({
    page: 1,
    limit: 99999,
  });

  const trainerData = data?.data;

  const [addTrainee] = useAddUserMutation();

  const handleSave = async (values) => {
    const res = await tryCatchWrapper(
      addTrainee,
      { body: { ...values, role: "trainee" } },
      "Adding Trainee..."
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
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        <h3 className="text-2xl font-semibold mb-4">Add New Trainee</h3>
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
            name="trainer"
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
            Save
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GymAdminAddTrainee;
