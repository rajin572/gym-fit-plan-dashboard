/* eslint-disable no-unused-vars */
import { UploadOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Typography, Upload } from "antd";

const AddMuscelArea = ({ isAddModalOpen, setIsAddModalOpen }) => {
  const [form] = Form.useForm();

  const handleSave = async (values) => {};

  return (
    <Modal
      open={isAddModalOpen}
      onCancel={() => setIsAddModalOpen(false)}
      footer={null}
      centered
    >
      <p className="text-lg sm:text-xl lg:text-2xl mb-2 font-semibold text-base-color">
        Add Muscle Area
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
        <Typography.Title level={5}>Muscle Area Image</Typography.Title>
        <Form.Item
          rules={[{ required: true, message: "Please upload an image!" }]}
          className="relative w-full"
          name="image"
        >
          <Upload
            className=""
            multiple
            customRequest={(options) => {
              setTimeout(() => {
                options.onSuccess("ok");
              }, 1000);
            }}
            maxCount={10}
            accept="image/*"
            listType="picture"
          >
            <Button
              className="w-full h-10 !bg-primary-color !text-secondary-color border-da !border-secondary-color"
              icon={<UploadOutlined />}
            >
              Upload Exercise Image
            </Button>
          </Upload>
        </Form.Item>

        <Typography.Title level={5}>Muscle Area Name</Typography.Title>
        <Form.Item
          name="name"
          rules={[
            {
              required: true,
              message: "Please input the muscle Area name!",
            },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter Muscle Area Name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full h-12 bg-secondary-color !border-secondary-color !text-primary-color text-base sm:text-lg font-bold"
          >
            Save
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddMuscelArea;
