import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const gymApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllGym: builder.query({
      query: ({ page, search, limit }) => ({
        url: "/gym",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.gym],
    }),
    addGym: builder.mutation({
      query: (req) => ({
        url: `/gym`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.gym],
    }),
    updateGym: builder.mutation({
      query: (req) => ({
        url: `/gym/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.gym],
    }),
    blockGym: builder.mutation({
      query: (req) => ({
        url: `/gym/ban/${req.params}`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.gym],
    }),
    unblockGym: builder.mutation({
      query: (req) => ({
        url: `/gym/unban/${req.params}`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.gym],
    }),
  }),
});

export const {
  useGetAllGymQuery,
  useAddGymMutation,
  useUpdateGymMutation,
  useBlockGymMutation,
  useUnblockGymMutation,
} = gymApi;
