import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const FaqApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllFaq: builder.query({
      query: () => ({
        url: "/fandq",
        method: "GET",
      }),
      providesTags: [tagTypes.faq],
    }),
    addFaq: builder.mutation({
      query: (values) => ({
        url: `/fandq`,
        method: "POST",
        body: values,
      }),
      invalidatesTags: [tagTypes.faq],
    }),
    removeFaq: builder.mutation({
      query: (id) => ({
        url: `/fandq/${id?.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.faq],
    }),
  }),
});

export const { useGetAllFaqQuery, useAddFaqMutation, useRemoveFaqMutation } =
  FaqApi;
