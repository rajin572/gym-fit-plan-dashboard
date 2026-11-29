import { Link, useNavigate } from "react-router-dom";
import { Button, Form, Input, Typography } from "antd";

import Container from "../../Components/UI/Container";
import tryCatchWrapper from "../../utils/tryCatchWraper";
import { useLoginMutation } from "../../redux/features/auth/authApi";
import { useDispatch } from "react-redux";
import {
  setAccessToken,
  setUserInfo,
} from "../../redux/features/auth/authSlice";
import Cookies from "js-cookie";

const SignIn = () => {
  const dispatch = useDispatch();
  const [login] = useLoginMutation();
  const [form] = Form.useForm();
  const navigate = useNavigate(); // useNavigate hook for navigation

  const onFinish = async (values) => {
    let dataToSend = {};

    // Check if the email contains "@" to differentiate between email and username
    if (values.email.includes("@")) {
      // If "@" is in the email, use email and password
      dataToSend = { email: values.email, password: values.password };
    } else {
      // Otherwise, use username and pin
      dataToSend = { userName: values.email, pin: values.password };
    }

    const res = await tryCatchWrapper(
      login,
      { body: dataToSend },
      "Logging In..."
    );

    if (res?.statusCode === 200) {
      const userData = {
        _id: res?.data?.attributes?._id,
        userName: res?.data?.attributes?.userName,
        email: res?.data?.attributes?.email,
      };
      dispatch(setAccessToken(res?.data?.accessToken));
      dispatch(setUserInfo(userData));
      Cookies.set("gym_fit_plan_accessToken", res?.data?.accessToken, {
        path: "/",
        // remote: true,
        expires: 365,
        secure: false,
      });
      form.resetFields();
      // Redirect user to the appropriate page after login (example: dashboard)
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="text-base-color">
      <Container>
        <div className="min-h-screen flex justify-center items-center">
          <div className="w-full md:w-[80%] lg:w-[60%] xl:w-[40%] mx-auto">
            {/* -------- Sign In Page Header ------------ */}
            <div className="flex flex-col justify-center items-center">
              <div className="text-center mt-5 mb-8">
                <h1 className="text-3xl sm:text-4xl font-medium mb-4">
                  Log in to your account
                </h1>
                <p className="text-lg sm:text-xl mb-2">
                  Welcome back! Please enter your details.
                </p>
              </div>
            </div>
            {/* -------- Form Start ------------ */}

            <Form
              layout="vertical"
              className="bg-transparent w-full"
              form={form}
              onFinish={onFinish}
            >
              {/* Conditional Email or Username Field */}
              <Typography.Title level={4} style={{ color: "#222222" }}>
                Email / Username
              </Typography.Title>
              <Form.Item
                name="email"
                className="text-base-color"
                rules={[
                  {
                    required: true,
                    message: form.getFieldValue("email")
                      ? "Email is Required"
                      : "Username is Required",
                  },
                ]}
              >
                <Input
                  placeholder={
                    form.getFieldValue("email")
                      ? "Enter your email"
                      : "Enter your username"
                  }
                  className="py-2 px-3 text-xl bg-site-color border !border-[#667085] text-base-color"
                />
              </Form.Item>

              {/* Conditional Password or PIN Field */}
              <Typography.Title level={4} style={{ color: "#222222" }}>
                Password / PIN
              </Typography.Title>
              <Form.Item
                name="password"
                className="text-base-color"
                rules={[
                  {
                    required: true,
                    message: form.getFieldValue("email")
                      ? "Password is Required"
                      : "PIN is Required",
                  },
                ]}
              >
                <Input.Password
                  placeholder={
                    form.getFieldValue("email")
                      ? "Enter your password"
                      : "Enter your PIN"
                  }
                  className="py-2 px-3 text-xl bg-site-color border !border-[#667085] text-base-color"
                />
              </Form.Item>

              <div className="flex justify-end items-center mt-10">
                <Link
                  to="/forgot-password"
                  className="!text-secondary-color !underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  className="w-full py-6 border border-secondary-color hover:border-secondary-color text-xl text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded-2xl mt-8"
                  htmlType="submit"
                >
                  Sign In
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SignIn;
