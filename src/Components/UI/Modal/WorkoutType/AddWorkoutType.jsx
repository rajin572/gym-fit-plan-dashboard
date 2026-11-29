import { UploadOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Typography, Upload } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useAddWorkoutTypeMutation } from "../../../../redux/features/workoutType/workoutTypeApi";

const AddWorkoutType = ({ isAddModalOpen, setIsAddModalOpen }) => {
  const [form] = Form.useForm();

  const [addMuscleGroup] = useAddWorkoutTypeMutation();
  const handleSave = async (values) => {
    const { image, ...rest } = values;
    const finalimage = image?.fileList[0]?.originFileObj;
    const formData = new FormData();
    formData.append("image", finalimage);
    formData.append("data", JSON.stringify(rest));

    const res = await tryCatchWrapper(
      addMuscleGroup,
      { body: formData },
      "Adding Workout Type..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      setIsAddModalOpen(false);
    }
  };
  return (
    <Modal
      open={isAddModalOpen}
      onCancel={() => setIsAddModalOpen(false)}
      footer={null}
      centered
    >
      <p className="text-lg sm:text-xl lg:text-2xl mb-2 font-semibold text-base-color">
        Add Workout Type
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
        <Typography.Title level={5}>Workout Type Image</Typography.Title>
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
            maxCount={1}
            accept="image/*"
            listType="picture"
          >
            <Button
              className="w-full h-10 !bg-primary-color !text-secondary-color border-da !border-secondary-color"
              icon={<UploadOutlined />}
            >
              Upload Workout Image
            </Button>
          </Upload>
        </Form.Item>

        <Typography.Title level={5}>Workout Name</Typography.Title>
        <Form.Item
          name="name"
          rules={[
            {
              required: true,
              message: "Please input the Workout name!",
            },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter Workout Type Name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-700 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Description</Typography.Title>
        <Form.Item
          name="description"
          rules={[
            {
              required: true,
              message: "Please input the description!",
            },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input.TextArea
            rows={4}
            placeholder="Enter  Description"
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

export default AddWorkoutType;
