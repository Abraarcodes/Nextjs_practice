export default function Card({children}:{children: React.ReactNode}){

    return <div className="p-24 m-10 border-2 border-color-[#ddd] flex justify-center items-center shadow-2xl">
        {children}
    </div>

}