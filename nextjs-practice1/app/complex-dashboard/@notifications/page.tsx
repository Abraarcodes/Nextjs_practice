import Card from "@/app/components/Card"
import Link from "next/link"

export default function notifications(){
    return (<Card>
        <h1>This is notifications page</h1>
        <Link href='/complex-dashboard/archived' className="ml-2 text-indigo-500">Archived</Link>
        </Card>)
}