import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const gymEquipment = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllExercise: builder.query({
      query: ({ page, limit, search }) => ({
        url: "/exercise",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.exercise],
    }),
    addExercise: builder.mutation({
      query: (req) => ({
        url: `/exercise`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.exercise],
    }),
    updateExercise: builder.mutation({
      query: (req) => ({
        url: `/exercise/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.exercise],
    }),
    deleteExercise: builder.mutation({
      query: (req) => ({
        url: `/exercise/${req.params}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.exercise],
    }),
    branchAllExercise: builder.query({
      query: ({ page, limit, search }) => ({
        url: `/exercise/branchsExercise`,
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.exercise],
    }),
  }),
});

export const {
  useGetAllExerciseQuery,
  useAddExerciseMutation,
  useUpdateExerciseMutation,
  useDeleteExerciseMutation,
  useBranchAllExerciseQuery,
} = gymEquipment;
