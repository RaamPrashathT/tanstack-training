import { useQuery } from "@tanstack/react-query";
import { productsKeys } from "./products.keys";
import { productsApi } from "../service/productsApi";

export function useProducts(){
    return useQuery({
        queryKey: productsKeys.all,
        queryFn: () => productsApi.list()
    })
}