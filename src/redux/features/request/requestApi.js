import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const requestApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllRequest: builder.query({
      query: ({ page, search, limit }) => ({
        url: "/request-equipment",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.request],
    }),
    addRequest: builder.mutation({
      query: (req) => ({
        url: `/request-equipment`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.request],
    }),
  }),
});

export const { useGetAllRequestQuery, useAddRequestMutation } = requestApi;
