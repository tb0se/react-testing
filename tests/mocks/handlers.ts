import { db } from './db';

export const handlers = [
    // http.get('/products', () =>{
    //     return HttpResponse.json(products)
    // }),

    // http.get<{id: string}>('/products/:id', ({params}) =>{
    //     const { id } = params;

    //     const product = products.find((product) => product.id === Number.parseInt(id))

    //     if(!product){
    //         return new HttpResponse(null, {status: 404});
    //     }

    //     return HttpResponse.json(product);

    // })

    //  We can generate all the imports above bu
    ...db.product.toHandlers('rest'), // returns handlers for http methods
    ...db.category.toHandlers('rest')
]