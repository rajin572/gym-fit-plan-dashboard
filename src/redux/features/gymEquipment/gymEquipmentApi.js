import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const gymEquipmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllEquipment: builder.query({
      query: ({ page, search, limit }) => ({
        url: "/equipment",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.gymEquipment],
    }),
    addEquipment: builder.mutation({
      query: (req) => ({
        url: `/equipment`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.gymEquipment],
    }),
    updateEqipment: builder.mutation({
      query: (req) => ({
        url: `/equipment/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.gymEquipment],
    }),
    removeEquipment: builder.mutation({
      query: (req) => ({
        url: `/equipment/${req.params}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.gymEquipment],
    }),
    branchAllAddEquipment: builder.query({
      query: ({ page, limit, search }) => ({
        url: `/add-equipment`,
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.gymEquipment],
    }),
    addBranchEquipment: builder.mutation({
      query: (req) => ({
        url: `/add-equipment`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.gymEquipment],
    }),
    deleteBranchEquipment: builder.mutation({
      query: (req) => ({
        url: `/add-equipment/${req.params}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.gymEquipment],
    }),
    requestBranchEquipment: builder.mutation({
      query: (req) => ({
        url: `/request-equipment`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.gymEquipment],
    }),
    getAllMyStation: builder.query({
      query: ({ page, search, limit }) => ({
        url: "/station/mystations",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes.gymEquipment],
    }),
  }),
});

export const {
  useGetAllEquipmentQuery,
  useAddEquipmentMutation,
  useUpdateEqipmentMutation,
  useRemoveEquipmentMutation,
  useBranchAllAddEquipmentQuery,
  useAddBranchEquipmentMutation,
  useDeleteBranchEquipmentMutation,
  useRequestBranchEquipmentMutation,
  useGetAllMyStationQuery,
} = gymEquipmentApi;
