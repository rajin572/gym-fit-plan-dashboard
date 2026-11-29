import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const gymStation = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllStation: builder.query({
      query: ({ page, limit, search }) => ({
        url: "/station",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.station],
    }),
    addStation: builder.mutation({
      query: (req) => ({
        url: `/station`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.station, tagTypes.branch, tagTypes.gym],
    }),
    updateStation: builder.mutation({
      query: (req) => ({
        url: `/station/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.station, tagTypes.branch, tagTypes.gym],
    }),
    deleteStation: builder.mutation({
      query: (req) => ({
        url: `/station/${req.params}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.station, tagTypes.branch, tagTypes.gym],
    }),
  }),
});

export const {
  useGetAllStationQuery,
  useAddStationMutation,
  useUpdateStationMutation,
  useDeleteStationMutation,
} = gymStation;
