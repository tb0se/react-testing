/* eslint-disable @typescript-eslint/unbound-method */
import { factory, manyOf, oneOf, primaryKey} from "@mswjs/data";
import { faker } from "@faker-js/faker";


// in memory database, it is a single global instance shared between our tests
export const db = factory({
    product: {
        id: primaryKey(faker.number.int),
        name: faker.commerce.productName,
        price: () => faker.number.int({min: 1, max: 100}),
        categoryId: faker.number.int,
        category: oneOf('category')
    },
    category: {
        id: primaryKey(faker.number.int),
        name: faker.commerce.department,
        products: manyOf('product')
    }
})

//  HELPER functions

export const getProductsByCategory = (categoryId: number) =>
     db.product.findMany({
        where: {
            categoryId: { equals: categoryId}
        }
    })