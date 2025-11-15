import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Define a service using a base URL and expected endpoints
export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }),
  endpoints: (build) => ({
    getAllProducts: build.query({
      query: () => `products?limit=9`,
    }),
    getProductByName: build.query({
      query: (name) => `products/search?q=${name}`,
    }),
    getProductById: build.query({
      query: (id) => `products/search?q=${id}`,
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetAllProductsQuery, useGetProductByNameQuery, useGetProductByIdQuery } = productApi;
