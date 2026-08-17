import type { Client } from "../types";

interface ClientCardProps extends Client{
    isDeleteModeOn: boolean;
    handleDeleteClient:(id:number)=>void;
}
const ClientCard=({id,name,phone,email,createdAt,isDeleteModeOn,handleDeleteClient}:ClientCardProps)=>{
    
    return (
        <article className={`flex flex-col rounded-2xl m-4 px-3 py-2 pr-10 pb-5 gap-2 
        bg-slate-800 border-2 shadow-xl/20 ${isDeleteModeOn ? " border-red-700/50 hover:border-red-600" : "border-slate-700/50 hover:border-slate-600 "}
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 `}>
            <header className=" flex align-middle pb-2 m-3 gap-3 border-b-2 border-gray-700">
                <h2 className="text-3xl "> {name}</h2>
                <p className="font-light text-lg ml-2 box-border p-0 ">{createdAt}</p>
                
            </header>
            <h3 className="text-base font-semibold">Numero: </h3>
            <p>{phone} </p>
            <h3 className="text-base font-semibold">Email: </h3>
            <p>{email}</p>

            {/* ativa a opção de deletar */}
            {isDeleteModeOn && (<button onClick={()=>handleDeleteClient(id)} className=" text-2xl ml-auto size-12 m-2 mr-6 rounded-md box-border p-2
             border-gray-700 border-2 hover:border-red-700
             transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50">{"\u{2715}"}</button>)}

        </article>
    );
}

export default ClientCard;