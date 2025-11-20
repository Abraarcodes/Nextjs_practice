export default function layout({children}:{
    children: React.ReactNode
}){
    return (
        <div>
            {children}
            <h3>The featured product is ....</h3>
        </div>
    )
}