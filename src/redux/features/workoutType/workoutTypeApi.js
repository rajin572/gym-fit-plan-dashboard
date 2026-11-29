import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const workoutTypeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllWorkoutType: builder.query({
      query: ({ page, search, limit }) => ({
        url: "/workout-type",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.workoutType],
    }),
    addWorkoutType: builder.mutation({
      query: (req) => ({
        url: `/workout-type`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.workoutType],
    }),
    updateWorkoutType: builder.mutation({
      query: (req) => ({
        url: `/workout-type/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.workoutType],
    }),
    removeWorkoutType: builder.mutation({
      query: (req) => ({
        url: `/workout-type/${req.params}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.workoutType],
    }),
  }),
});

export const {
  useGetAllWorkoutTypeQuery,
  useAddWorkoutTypeMutation,
  useUpdateWorkoutTypeMutation,
  useRemoveWorkoutTypeMutation,
} = workoutTypeApi;
