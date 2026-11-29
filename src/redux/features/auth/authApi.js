import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const auth_url = "/auth";

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation({
      query: (req) => ({
        url: `${auth_url}/login`,
        method: "POST",
        body: req?.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    forgetPassword: build.mutation({
      query: (req) => {
        return {
          url: "/auth/forget-password",
          method: "POST",
          body: req?.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    resendForgetOTP: build.mutation({
      query: (req) => {
        return {
          url: `auth/resend-otp`,
          method: "POST",
          body: req?.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    forgetOtpVerify: build.mutation({
      query: (req) => {
        return {
          url: `${auth_url}/verify-otp`,
          method: "POST",
          body: req?.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    resetPassword: build.mutation({
      query: (req) => {
        return {
          url: `${auth_url}/reset-password`,
          method: "POST",
          body: req?.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    changePassword: build.mutation({
      query: (req) => {
        return {
          url: `${auth_url}/change-password`,
          method: "PATCH",
          body: req?.body,
        };
      },
      invalidatesTags: [tagTypes.auth],
    }),
    resetPasswordAdmin: build.mutation({
      query: (req) => {
        return {
          url: `${auth_url}/reset-pass-admin/${req.params}`,
          method: "PATCH",
          body: req?.body,
        };
      },
      invalidatesTags: [
        tagTypes.auth,
        tagTypes.user,
        tagTypes.trainer,
        tagTypes?.trainee,
      ],
    }),
  }),
});

export const {
  useLoginMutation,
  useForgetPasswordMutation,
  useResendForgetOTPMutation,
  useForgetOtpVerifyMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useResetPasswordAdminMutation,
} = authApi;
