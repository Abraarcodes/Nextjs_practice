'use client'

import { usePathname } from "next/navigation";

export default function(){
    const path = usePathname();
    let paths = path.split('/')
    return <h1>The product {paths[2]} and review {paths[4]} is not found</h1>
}