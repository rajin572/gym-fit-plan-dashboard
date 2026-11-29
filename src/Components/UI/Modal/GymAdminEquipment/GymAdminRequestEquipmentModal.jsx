import { Button, Form, Input, Modal, Typography } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useRequestBranchEquipmentMutation } from "../../../../redux/features/gymEquipment/gymEquipmentApi";

const GymAdminRequestEquipment = ({
  isRequestModalVisible,
  handleRequestModalCancel,
}) => {
  const [form] = Form.useForm();
  const [requestEquipment] = useRequestBranchEquipmentMutation();
  const handleSave = async (values) => {
    const res = await tryCatchWrapper(
      requestEquipment,
      { body: values },
      "Adding Equipment..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      handleRequestModalCancel();
    }
  };

  return (
    <Modal
      open={isRequestModalVisible}
      onCancel={() => handleRequestModalCancel()}
      footer={null}
      centered
    >
      <p className="text-lg sm:text-xl lg:text-2xl mb-2 font-semibold text-base-color">
        Request New Equipment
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
        {" "}
        <Typography.Title level={5}>Equipment Name</Typography.Title>
        <Form.Item
          name="name"
          rules={[
            {
              required: true,
              message: "Please input the Equipment Name!",
            },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter Equipment Name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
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
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter Description"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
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

export default GymAdminRequestEquipment;
