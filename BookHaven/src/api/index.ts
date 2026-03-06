import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'apiSlice',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getEmailList: builder.query({
      query: () => '/email-list',
    }),
    addNewEmail: builder.mutation({
      query: (data) => {
        return {
          url: '/add-email',
          method: 'POST',
          body: data,
        };
      },
    }),
    deleteEmail: builder.mutation({
      query: (data) => {
        return {
          url: '/delete-email',
          method: 'DELETE',
          body: data,
        };
      },
    }),
  }),
});

export const {
  useAddNewEmailMutation,
  useGetEmailListQuery,
  useDeleteEmailMutation,
} = apiSlice;
