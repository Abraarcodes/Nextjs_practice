'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"

const navlinks=[
    {'name':'Signup','href':'/signup'},
    {'name':'Signin','href':'/signin'},
    {'name':'Register','href':'/register'}
]



export default function AuthLayout({children}:{
    children: React.ReactNode
}){
    const pathname = usePathname()
return(
    <div>
        {navlinks.map((nav)=>(
            
            <Link href={nav.href} key={nav.name} className={`mr-2 ${nav.href===pathname ? 'text-blue-500': ''}`}>
                {nav.name}
            </Link>
))}
    </div>
)
}