import { prisma } from "#/lib/prisma";

export async function listProducts() {
    return prisma.product.findMany({
        orderBy: {
            "createdAt": "desc"
        }
    })
}