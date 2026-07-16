import { createServerFn } from "@tanstack/react-start";
import { listProducts } from "../server/products.server";

export const listProductsFn = createServerFn({
    method: "GET",
}).handler(async () => {
    return await listProducts();
});