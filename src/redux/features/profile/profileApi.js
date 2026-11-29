import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: ({ id }) => ({
        url: `/users/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.profile],
    }),
    updateProfile: builder.mutation({
      query: (req) => ({
        url: "/users/update",
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [
        tagTypes.profile,
        tagTypes.user,
        tagTypes.trainer,
        tagTypes.trainee,
      ],
    }),
  }),
});

export const { useGetProfileQuery, useUpdateProfileMutation } = profileApi;
