/* eslint-disable react/prop-types */
import { Button, Form, Input, Modal, Typography } from "antd";
import { useUpdateMeasurementMutation } from "../../../../redux/features/measurement/measurementAPi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useEffect } from "react";

const EditMeasurement = ({
  isEditModalVisible,
  handleCancel,
  // eslint-disable-next-line no-unused-vars
  currentRecord,
}) => {
  const [form] = Form.useForm();
  const [editMeasurement] = useUpdateMeasurementMutation();

  useEffect(() => {
    if (currentRecord) {
      form.setFieldsValue({
        name: currentRecord.name,
        unit: currentRecord.unit,
        defaultValue: currentRecord.defaultValue,
      });
    }
  }, [currentRecord, form]);

  const handleSave = async (values) => {
    const data = {
      name: values.name,
      unit: values.unit,
      defaultValue: Number(values.defaultValue),
    };
    const res = await tryCatchWrapper(
      editMeasurement,
      { body: data, params: currentRecord._id },
      "Updating Measurement..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      handleCancel();
    }
  };

  return (
    <Modal
      open={isEditModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      className="lg:!w-[500px]"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        <Typography.Title level={5}>Measurement Name</Typography.Title>
        <Form.Item
          name="name"
          rules={[
            { required: true, message: "Please input the measurement name!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter measurement name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Measurement Unit</Typography.Title>
        <Form.Item
          name="unit"
          rules={[
            { required: true, message: "Please input the measurement unit!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter measurement unit"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Default Value</Typography.Title>
        <Form.Item
          name="defaultValue"
          rules={[
            { required: true, message: "Please input the Default Value!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter Default Value"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full h-12 !bg-secondary-color !border-none !border-secondary-color !text-primary-color text-base sm:text-lg font-bold"
          >
            Add
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditMeasurement;
