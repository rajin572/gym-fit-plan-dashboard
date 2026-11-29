import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const muscleGroupApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllMuscleGroup: builder.query({
      query: ({ page, search, limit }) => ({
        url: "/m-group",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.muscleGroup],
    }),
    addMuscleGroup: builder.mutation({
      query: (req) => ({
        url: `/m-group`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.muscleGroup],
    }),
    updateMuscleGroup: builder.mutation({
      query: (req) => ({
        url: `/m-group/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.muscleGroup],
    }),
    removeMuscleGroup: builder.mutation({
      query: (req) => ({
        url: `/m-group/${req.params}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.muscleGroup],
    }),
  }),
});

export const {
  useGetAllMuscleGroupQuery,
  useAddMuscleGroupMutation,
  useUpdateMuscleGroupMutation,
  useRemoveMuscleGroupMutation,
} = muscleGroupApi;
