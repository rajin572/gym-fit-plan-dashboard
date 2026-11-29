import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const gymMeasurement = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllMeasurement: builder.query({
      query: ({ page, limit }) => ({
        url: "/measurement",
        method: "GET",
        params: {
          page,
          limit,
        },
      }),
      providesTags: [tagTypes.measurement],
    }),
    addMeasurement: builder.mutation({
      query: (req) => ({
        url: `/measurement`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.measurement],
    }),
    updateMeasurement: builder.mutation({
      query: (req) => ({
        url: `/measurement/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.measurement],
    }),
    deleteMeasurement: builder.mutation({
      query: (req) => ({
        url: `/measurement/${req.params}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.measurement],
    }),
  }),
});

export const {
  useGetAllMeasurementQuery,
  useAddMeasurementMutation,
  useUpdateMeasurementMutation,
  useDeleteMeasurementMutation,
} = gymMeasurement;
