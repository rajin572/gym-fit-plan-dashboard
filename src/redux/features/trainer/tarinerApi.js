import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const trainerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllTrainer: builder.query({
      query: ({ page, limit, search }) => ({
        url: "/trainer/all-trainers",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.trainer],
    }),
    getTraineeByTrainerId: builder.query({
      query: ({ page, limit, id }) => ({
        url: `/trainer/${id}`,
        method: "GET",
        params: {
          page,
          limit,
        },
      }),
      providesTags: [tagTypes.trainer],
    }),
    reassignTrainer: builder.mutation({
      query: (req) => ({
        url: `/trainer/re-assign/${req.params}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.trainer],
    }),
    getTrainerRatio: builder.query({
      query: ({ year, branch }) => ({
        url: `users/trainer-ratio`,
        method: "GET",
        params: {
          year,
          branch,
        },
      }),
      providesTags: [tagTypes.trainer],
    }),
  }),
});

export const {
  useGetAllTrainerQuery,
  useGetTraineeByTrainerIdQuery,
  useReassignTrainerMutation,
  useGetTrainerRatioQuery,
} = trainerApi;
