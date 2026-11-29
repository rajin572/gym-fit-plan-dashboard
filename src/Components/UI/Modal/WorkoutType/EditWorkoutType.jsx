import { UploadOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Typography, Upload } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useUpdateWorkoutTypeMutation } from "../../../../redux/features/workoutType/workoutTypeApi";
import { useEffect, useState } from "react";
import { getImageUrl } from "../../../../helpers/config/envConfig";

const EditWorkoutType = ({
  isEditModalOpen,
  handleCancelEditModal,
  currentRecord,
}) => {
  const [form] = Form.useForm();
  const imageApiUrl = getImageUrl();

  const [editMuscleGroup] = useUpdateWorkoutTypeMutation();
  const [imageUrl, setImageUrl] = useState(
    imageApiUrl + "/" + currentRecord?.image
  ); // Use this for showing image preview

  useEffect(() => {
    form.setFieldsValue(currentRecord);
    setImageUrl(imageApiUrl + "/" + currentRecord?.image);
  }, [currentRecord, form]);

  const handleImageChange = (info) => {
    if (info.fileList.length > 0) {
      const newImage = info.fileList[0]?.originFileObj;
      // Update preview image URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result); // Set preview for image
      };
      reader.readAsDataURL(newImage);
    } else {
      // If image is removed, reset the formData and image preview

      setImageUrl(imageApiUrl + "/" + currentRecord?.image); // Show the current image as fallback
    }
  };

  const handleSave = async (values) => {
    const { image, ...rest } = values;
    const formData = new FormData();

    const finalimage = image?.fileList?.[0]?.originFileObj;

    if (finalimage) {
      formData.append("image", finalimage);
    }

    formData.append("data", JSON.stringify(rest));

    const res = await tryCatchWrapper(
      editMuscleGroup,
      { body: formData, params: currentRecord._id },
      "Adding Workout Type..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      handleCancelEditModal();
    }
  };
  return (
    <Modal
      open={isEditModalOpen}
      onCancel={handleCancelEditModal}
      footer={null}
      centered
    >
      <p className="text-lg sm:text-xl lg:text-2xl mb-2 font-semibold text-base-color">
        Edit Workout Type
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
            onChange={handleImageChange}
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
        <div className="my-4 text-base sm:text-lg lg:text-xl flex flex-col gap-3">
          <Typography.Text className="text-sm text-gray-500">
            Current Image:
          </Typography.Text>
          <img
            src={imageUrl} // Display uploaded or current image
            alt={currentRecord?.name}
            className="w-40 h-40 rounded"
          />
        </div>{" "}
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
            Update
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditWorkoutType;
