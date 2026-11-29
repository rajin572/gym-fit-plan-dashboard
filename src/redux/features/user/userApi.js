import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addUser: builder.mutation({
      query: (req) => ({
        url: `/auth/add-user`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.user, tagTypes.trainer, tagTypes?.trainee],
    }),
    getAllUsers: builder.query({
      query: ({ page, search, limit, role }) => ({
        url: "/users",
        method: "GET",
        params: {
          page,
          limit,
          search,
          role,
        },
      }),
      providesTags: [tagTypes.user],
    }),

    blockUser: builder.mutation({
      query: (req) => ({
        url: `/users/ban/${req.params}`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.user, tagTypes.trainer, tagTypes?.trainee],
    }),

    unBlockUser: builder.mutation({
      query: (req) => {
        return {
          url: `/users/unBan/${req.params}`,
          method: "PUT",
        };
      },
      invalidatesTags: [tagTypes.user, tagTypes.trainer, tagTypes?.trainee],
    }),
    addAdmin: builder.mutation({
      query: (req) => ({
        url: `/auth/add-admin`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.user],
    }),
    removeUser: builder.mutation({
      query: (req) => ({
        url: `/users/${req.params}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.user],
    }),
  }),
});

export const {
  useAddUserMutation,
  useGetAllUsersQuery,
  useBlockUserMutation,
  useUnBlockUserMutation,
  useAddAdminMutation,
  useRemoveUserMutation,
} = userApi;
