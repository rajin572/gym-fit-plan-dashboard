import { UploadOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Typography, Upload } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useUpdateEqipmentMutation } from "../../../../redux/features/gymEquipment/gymEquipmentApi";
import { useEffect, useState } from "react";
import { getImageUrl } from "../../../../helpers/config/envConfig";

const GymAdminEditEquipment = ({
  isEditModalVisible,
  handleEditCancel,
  currentRecord,
}) => {
  const imageApiUrl = getImageUrl();

  const [update] = useUpdateEqipmentMutation();
  const [form] = Form.useForm();

  const [imageUrl, setImageUrl] = useState(
    imageApiUrl + "/" + currentRecord?.image
  ); // Use this for showing image preview

  useEffect(() => {
    form.setFieldsValue(currentRecord);
    setImageUrl(imageApiUrl + "/" + currentRecord?.image);
  }, [form, currentRecord]);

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
    console.log(image);
    const formData = new FormData();
    if (image && image?.fileList?.[0]?.originFileObj) {
      const finalimage = image?.fileList?.[0]?.originFileObj;
      formData.append("image", finalimage);
    }
    formData.append("data", JSON.stringify(rest));

    const res = await tryCatchWrapper(
      update,
      { body: formData, params: currentRecord._id },
      "Updating Equipment..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      handleEditCancel();
    }
  };

  return (
    <Modal
      open={isEditModalVisible}
      onCancel={() => handleEditCancel()}
      footer={null}
      centered
      className="lg:!w-[800px]"
    >
      <p className="text-lg sm:text-xl lg:text-2xl mb-2 font-semibold text-base-color">
        Edit Equipment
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
        <Typography.Title level={5}>Equipment Name</Typography.Title>
        <Form.Item
          name="equipmentName"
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
        <Typography.Title level={5}>Equipment Image</Typography.Title>
        <Form.Item name="image">
          <Upload
            className=""
            name="image"
            customRequest={(options) => {
              setTimeout(() => {
                options.onSuccess("ok");
              }, 1000);
            }}
            onChange={handleImageChange} // Handle image change
            maxCount={1}
            accept="image/*"
            listType="picture"
          >
            <Button
              className="w-full h-10 !bg-primary-color !text-secondary-color border-da !border-secondary-color"
              icon={<UploadOutlined />}
            >
              Upload Equipment Image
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
        </div>

        <Typography.Title level={5}>Details</Typography.Title>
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
            placeholder="Enter Equipment Description"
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

export default GymAdminEditEquipment;
