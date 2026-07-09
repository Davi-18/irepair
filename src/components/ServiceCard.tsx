interface OrderProps{
    id:number;
    nomeCliente:string;
    modeloAparelho:string;
    defeito:string;
    status:string;
    
}

export function ServiceCard({id,nomeCliente,modeloAparelho,defeito,status}:OrderProps){
    return(
        <article className=" flex flex-col rounded-2xl m-4 px-3 py-2 pb-5 gap-2 bg-slate-800">
            <header className=" flex align-middle pb-2 m-3 justify-between border-b-2 border-gray-700">
                <h2 className="text-3xl ">Nº{id} {nomeCliente}</h2>
                <span className="text-lg">{status}</span>
            </header>
            <h3 className="text-base font-semibold">Modelo do Aparelho: </h3>
            <p>{modeloAparelho} </p>
            <h3 className="text-base font-semibold">Descrição do Defeito: </h3>
            <p>{defeito}</p>
        </article>
    );

}