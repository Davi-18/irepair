import { StatusTag } from "./StatusTag";

interface OrderProps{
    data: Date;
    nomeCliente: string;
    modeloAparelho: string;
    defeito: string;
    status: string;

    deleteOrder: ()=>void;
    updateStatus: (status:string) =>void;
}

export function ServiceCard({data,nomeCliente,modeloAparelho,defeito,status,deleteOrder,updateStatus}:OrderProps){
    
    return(
        <article className=" flex flex-col rounded-2xl m-4 px-3 py-2 pr-10 pb-5 gap-2 bg-slate-800">
            <header className=" flex align-middle pb-2 m-3 gap-3 border-b-2 border-gray-700">
                <h2 className="text-3xl "> {nomeCliente}</h2>
                <p className="font-light text-lg ml-2 box-border p-0 ">{data.toLocaleString("pt-br")}</p>
                <StatusTag status={status} updateStatus={updateStatus}/>
            </header>
            <h3 className="text-base font-semibold">Modelo do Aparelho: </h3>
            <p>{modeloAparelho} </p>
            <h3 className="text-base font-semibold">Descrição do Defeito: </h3>
            <p>{defeito}</p>

            <button onClick={deleteOrder} className=" text-2xl ml-auto size-12 m-2 mr-6 rounded-md box-border p-2
             border-gray-700 border-2 hover:border-red-700 hover:border-2">{"\u{2715}"}</button>

        </article>
    );
}