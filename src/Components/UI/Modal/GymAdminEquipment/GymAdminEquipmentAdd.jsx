import { Button, Form, Modal, Select, Typography } from "antd";
import {
  useAddBranchEquipmentMutation,
  useGetAllEquipmentQuery,
} from "../../../../redux/features/gymEquipment/gymEquipmentApi";
import { FadeLoader } from "react-spinners";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";

const GymAdminAddEquipmentModal = ({
  isAddModalVisible,
  handleAddModalCancel,
}) => {
  const { Option } = Select;
  const [form] = Form.useForm();
  const [addEquipment] = useAddBranchEquipmentMutation();

  const { data, isFetching } = useGetAllEquipmentQuery(
    {
      page: 1,
      limit: 999999,
    },
    {
      skip: !isAddModalVisible,
      refetchOnMountOrArgChange: true,
    }
  );
  const equipmentData = data?.data?.attributes?.equipment;

  const handleSave = async (values) => {
    const res = await tryCatchWrapper(
      addEquipment,
      { body: values },
      "Adding Equipment..."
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
      <p className="text-lg sm:text-xl lg:text-2xl mb-2 font-semibold text-base-color">
        Add New Equipment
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
        {isFetching ? (
          <div className="flex justify-center items-center h-20">
            <FadeLoader color="#19363D" />
          </div>
        ) : (
          <div>
            <Typography.Title level={5}>Equipment Name</Typography.Title>
            <Form.Item
              name="equipment"
              rules={[
                { required: true, message: "Please select a Equipment Name!" },
              ]}
            >
              <Select
                className="h-10 !outline-none !ring-0 !border-secondary-color"
                placeholder="Select a Equipment Name"
              >
                {equipmentData?.map((item) => (
                  <Option key={item._id} value={item._id}>
                    {item.equipmentName}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
        )}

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

export default GymAdminAddEquipmentModal;
