import { z } from "zod"

export const productSchema = z.object({
    id: z.number(),
    name: z.string().min(1, { message: "Name is required" }),
    description: z.string().min(1, { message: "Description is required" }).optional(),
    price: z.number().min(0, { message: "Price must be greater than or equal to 0" }),
    stock: z.number().min(0, { message: "Stock must be greater than or equal to 0" }),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
})

export const productsResponseSchema = z.array(productSchema)

export type Product = z.infer<typeof productSchema>
export type ProductsResponse = z.infer<typeof productsResponseSchema>