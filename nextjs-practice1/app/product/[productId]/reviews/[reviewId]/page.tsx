// import {notFound} from 'next/navigation'

// export default async function({params}:{
//     params:Promise<{productId: string , reviewId: string}>
// }){
//     const {productId,reviewId}= await params;
//     if(parseInt(reviewId)>1000){
//         notFound();
//     }

    
//     return <h1>Page for product {productId} and review {reviewId}</h1>
// }




import {notFound} from 'next/navigation'

function getRandom(count:number){
    return Math.floor(Math.random()*count)
}

export default async function({params}:{
    params:Promise<{productId: string , reviewId: string}>
}){

    const random = getRandom(2);
    if(random===1){
        throw new Error("This is an error")
    }
    const {productId,reviewId}= await params;
    if(parseInt(reviewId)>1000){
        notFound();
    }

    
    return <h1>Page for product {productId} and review {reviewId}</h1>
}