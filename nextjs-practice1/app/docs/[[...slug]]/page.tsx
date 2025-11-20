import { Metadata } from "next";

export const metadata: Metadata = {
    title:"Docs"
}

export default async function({params}:
    {params: Promise<{slug: string[]}>}
){
    const {slug}= await params;
    console.log(slug)
    if(slug?.length===1){
        return <h1>This is feature {slug[0]} page</h1>
    }
    else if(slug?.length===2){
        return <h1>This is feature {slug[0]} and category {slug[1]}</h1>
    }
    return <h1>This is docs page</h1>
}