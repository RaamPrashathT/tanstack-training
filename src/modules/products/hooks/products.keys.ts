import type { ProductsResponse } from "../types/products.types";

export const productsKeys = {
    all: ["products"] as const,

    lists: () => [...productsKeys.all, "list"] as const,
    list: (params: ProductsResponse) => [...productsKeys.lists(), params] as const,
}