

export default function DashboardLayout({children, analytics,revenue,notifications}:
    {
        children: React.ReactNode,
        analytics: React.ReactNode,
        revenue: React.ReactNode,
        notifications: React.ReactNode
    }
){

    return (
        <div>
        <div>{children}</div>
        <div className="flex">
            <div className="flex flex-col">
                <div>{analytics}</div>
                <div>{revenue}</div>
            </div>
            <div className="flex flex-1">
                {notifications}
            </div>
        </div>
        </div>
    )

}