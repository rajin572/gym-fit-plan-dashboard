import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const traineeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllTrainee: builder.query({
      query: ({ page, limit, search }) => ({
        url: "/trainee/alltrainee/",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
      providesTags: [tagTypes?.trainee],
    }),
    getTraineRatio: builder.query({
      query: ({ year, branch }) => ({
        url: `users/trainee-ratio`,
        method: "GET",
        params: {
          year,
          branch,
        },
      }),
      providesTags: [tagTypes.trainee],
    }),
  }),
});

export const { useGetAllTraineeQuery, useGetTraineRatioQuery } = traineeApi;
