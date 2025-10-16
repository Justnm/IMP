import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../providers/store';

type Import = {
  id: number;
  status: string;
  incoterm: string;
  port_depart: string;
  port_arrivee: string;
  montant_estime?: number;
  customer_name?: string;
};

type ImportListResponse = {
  data: Import[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};

type ImportDetailResponse = {
  data: Import & { commentaires?: Record<string, unknown> };
  timeline: Array<{ id: number; status: string; note: string }>;
};

export const importsApi = createApi({
  reducerPath: 'importsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/v1',
    credentials: 'include',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.csrfToken;
      if (token) {
        headers.set('X-XSRF-TOKEN', token);
      }
      return headers;
    },
  }),
  tagTypes: ['Import'],
  endpoints: (builder) => ({
    getImports: builder.query<ImportListResponse, Record<string, unknown> | void>({
      query: (params) => ({
        url: 'imports',
        params,
      }),
      providesTags: ['Import'],
    }),
    getImport: builder.query<ImportDetailResponse, string>({
      query: (id) => `imports/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Import', id }],
    }),
    transitionImport: builder.mutation<ImportDetailResponse, { id: string; payload: { next_status: string; note: string } }>({
      query: ({ id, payload }) => ({
        url: `imports/${id}/transition`,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: (_result, _error, arg) => [{ type: 'Import', id: arg.id }, 'Import'],
    }),
  }),
});

export const {
  useGetImportsQuery,
  useGetImportQuery,
  useTransitionImportMutation,
} = importsApi;
