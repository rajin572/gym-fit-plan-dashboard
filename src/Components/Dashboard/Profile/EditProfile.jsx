/* eslint-disable no-unused-vars */
import { Button, ConfigProvider, Form, Input, Typography, Upload } from "antd";
import { useEffect, useState } from "react";
import { MdOutlineEdit } from "react-icons/md";
import { IoCameraOutline, IoChevronBackOutline } from "react-icons/io5";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
} from "../../../redux/features/profile/profileApi";
import { getImageUrl } from "../../../helpers/config/envConfig";
import Cookies from "js-cookie";
import { decodedToken } from "../../../utils/jwt";
import Loading from "../../UI/Loading";
import tryCatchWrapper from "../../../utils/tryCatchWraper";

const EditProfile = () => {
  const token = Cookies.get("gym_fit_plan_accessToken");
  const userdata = decodedToken(token);
  const { data, isFetching } = useGetProfileQuery({ id: userdata?._id });
  const [updateProfile] = useUpdateProfileMutation();
  const imageApiUrl = getImageUrl();
  const [form] = Form.useForm();

  const profileData = data?.data?.attributes?.userDetails;
  const profileImage = imageApiUrl + profileData?.image;
  const [imageUrl, setImageUrl] = useState(profileImage);

  useEffect(() => {
    if (profileData?.image) {
      setImageUrl(imageApiUrl + profileData.image); // Update image URL when profile data changes
    }
  }, [profileData, imageApiUrl]);

  const handleImageUpload = (info) => {
    if (info.file.status === "removed") {
      setImageUrl(profileImage); // Reset to null or fallback image
    } else {
      const file = info.file.originFileObj || info.file; // Handle the file object safely
      if (file) {
        setImageUrl(URL.createObjectURL(file)); // Set the preview URL of the selected image
      }
    }
  };

  useEffect(() => {
    form.setFieldsValue({
      userName: profileData?.userName,
      fullName: profileData?.fullName,
      email: profileData?.email,
      phoneNumber: profileData?.phoneNumber,
    });
  }, [form, profileData]);

  const onFinish = async (values) => {
    const userImage = values.image?.fileList?.[0]?.originFileObj;

    const data = {
      fullName: values.fullName,
      phoneNumber: values.phoneNumber,
    };

    const formData = new FormData();
    if (userImage) {
      formData.append("image", userImage);
    }
    formData.append("data", JSON.stringify(data));

    await tryCatchWrapper(
      updateProfile,
      { body: formData },
      "Updating Profile..."
    );
  };

  if (isFetching) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <Loading />
      </div>
    );
  }

  return (
    <div className=" lg:w-[70%] mx-auto">
      <Form
        form={form}
        onFinish={onFinish}
        layout="vertical"
        className="bg-transparent py-10 text-base-color w-full "
      >
        <div className="mt-5 flex flex-col justify-start items-start gap-x-4">
          <div className=" relative">
            <img
              className="h-40 w-40 relative rounded-full border border-secondary-color object-contain"
              src={imageUrl}
              alt=""
            />
            <Form.Item name="image">
              <Upload
                customRequest={(options) => {
                  setTimeout(() => {
                    options.onSuccess("ok");
                  }, 1000);
                }}
                onChange={handleImageUpload}
                maxCount={1}
                accept="image/*"
                listType="picture"
                className="absolute -top-10 !right-3 text-end"
              >
                <Button
                  style={{
                    zIndex: 1,
                  }}
                  className="bg-white p-2 w-fit h-fit rounded-full shadow !border-none"
                >
                  <IoCameraOutline
                    className="w-5 h-5"
                    style={{ color: "#19363D" }}
                  />
                </Button>
              </Upload>
            </Form.Item>
          </div>
          <p className="text-5xl font-semibold -mt-5">
            {profileData?.fullName}
          </p>
        </div>

        <div className=" text-white mt-5">
          <Typography.Title level={5} style={{ color: "#222222" }}>
            Email
          </Typography.Title>
          <Form.Item
            value={profileData?.email}
            name="email"
            className="text-white "
          >
            <Input
              disabled
              suffix={<MdOutlineEdit />}
              type="email"
              placeholder="Enter your email"
              className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
            />
          </Form.Item>
          <Typography.Title level={5} style={{ color: "#222222" }}>
            User Name
          </Typography.Title>
          <Form.Item
            value={profileData?.userName}
            name="userName"
            className="text-white"
          >
            <Input
              disabled
              suffix={<MdOutlineEdit />}
              placeholder="Enter your Name"
              className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
            />
          </Form.Item>
          <Typography.Title level={5} style={{ color: "#222222" }}>
            Full Name
          </Typography.Title>
          <Form.Item
            value={profileData?.fullName}
            name="fullName"
            className="text-white"
          >
            <Input
              suffix={<MdOutlineEdit />}
              placeholder="Enter your full name"
              className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
            />
          </Form.Item>
          <Typography.Title level={5} style={{ color: "#222222" }}>
            Phone number
          </Typography.Title>
          <Form.Item
            value={profileData?.phoneNumber}
            name="phoneNumber"
            className="text-white"
          >
            <Input
              suffix={<MdOutlineEdit />}
              placeholder="Enter your Contact number"
              className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
            />
          </Form.Item>
          <Form.Item>
            <Button
              className="w-full py-6 border !border-secondary-color hover:border-secondary-color text-xl !text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded-2xl mt-8"
              htmlType="submit"
            >
              Save & Change
            </Button>
          </Form.Item>
        </div>
      </Form>
    </div>
  );
};
export default EditProfile;
