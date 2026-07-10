import type { Order } from "../types/Order";

export function ServiceCard({data,nomeCliente,modeloAparelho,defeito,status}:Order){
    return(
        <article className=" flex flex-col rounded-2xl m-4 px-3 py-2 pb-5 gap-2 bg-slate-800">
            <header className=" flex align-middle pb-2 m-3 gap-3 border-b-2 border-gray-700">
                <h2 className="text-3xl "> {nomeCliente}</h2>
                <p className="font-light text-lg ml-2 box-border p-0 ">{data.toLocaleString("pt-br")}</p>
                <span className="text-lg ml-auto">{status}</span>
            </header>
            <h3 className="text-base font-semibold">Modelo do Aparelho: </h3>
            <p>{modeloAparelho} </p>
            <h3 className="text-base font-semibold">Descrição do Defeito: </h3>
            <p>{defeito}</p>
        </article>
    );

}