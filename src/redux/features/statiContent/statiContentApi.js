import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const requestApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStaticContent: builder.query({
      query: ({ type }) => ({
        url: `static-contents`,
        method: "GET",
        params: { type },
      }),
      providesTags: [tagTypes.staticContent],
    }),
    addStaticContent: builder.mutation({
      query: (data) => ({
        url: `/static-contents`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.staticContent],
    }),
    getUserCount: builder.query({
      query: ({ branch }) => ({
        url: `/users/count/`,
        method: "GET",
        params: { branch },
      }),
      providesTags: [
        tagTypes.trainee,
        tagTypes.trainer,
        tagTypes.user,
        tagTypes.gym,
      ],
    }),
  }),
});

export const {
  useGetStaticContentQuery,
  useAddStaticContentMutation,
  useGetUserCountQuery,
} = requestApi;
