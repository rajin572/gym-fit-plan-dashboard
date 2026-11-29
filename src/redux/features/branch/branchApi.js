import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const branchApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllBranchByGymID: builder.query({
      query: ({ page, limit, id }) => ({
        url: `/branch/${id}`,
        method: "GET",
        params: {
          page,
          limit,
        },
      }),
      providesTags: [tagTypes.branch],
    }),
    addBranch: builder.mutation({
      query: (req) => ({
        url: `/branch`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.branch, tagTypes.gym],
    }),
    updateBranch: builder.mutation({
      query: (req) => ({
        url: `/branch/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.branch, tagTypes.gym],
    }),
  }),
});

export const {
  useGetAllBranchByGymIDQuery,
  useAddBranchMutation,
  useUpdateBranchMutation,
} = branchApi;
