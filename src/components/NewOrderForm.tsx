import { useState } from "react";

interface Order {
    data: Date;
    nomeCliente: string;
    modeloAparelho: string;
    defeito: string;
    status: string;
}
interface FormProps {
    adicionarOrder: (order: Order) => void;
}

export function NewOrderForm({adicionarOrder}: FormProps ){
    //cria userStates para cada propriedade para serem lidos nos inputs
    const [nomeCliente, setNomeCliente] = useState("");
    const [modeloAparelho, setModelo] = useState("");
    const [defeito, setDefeito] = useState("");
    const [status, setStatus] = useState("Aberto");

    //cria a ordem e adiciona usando a função herdada do app, impedindo que a pagina seja recarregada
    function handleAddNewOrder(e: React.ChangeEvent<HTMLFormElement>) {
        e.preventDefault();
        //cria ordem com os dados colhidos no input
        const newOrder: Order = {
            data: new Date(),
            nomeCliente,
            modeloAparelho,
            defeito,
            status
        }
        adicionarOrder(newOrder);
        //limpa os inputs:
        setNomeCliente("");
        setDefeito("");
        setModelo("");
        setStatus("Aberto");

    }
    return (
        <form onSubmit={handleAddNewOrder} className=" flex flex-col rounded-2xl m-4 px-3 py-2 pb-5 gap-2 bg-slate-800">
            <header className=" flex align-middle pb-2 m-3 justify-between border-b-2 border-gray-700">

                <input required type="text" className="text-3xl rounded-lg outline-0 border-gray-600 border-3 " 
                placeholder="Nome do Cliente" value={nomeCliente}
                    onChange={(e) => setNomeCliente(e.target.value)} />

                <select name="status" onChange={(e)=>setStatus(e.target.value)}>
                    <option value="Aberto">Aberto</option>
                    <option value="Em andamento">Em andamento</option>
                    <option value="Finalizado">Finalizado</option>
                </select>
            </header>
            <h3 className="text-base font-semibold">Modelo do Aparelho: </h3>
            <input required type="text" className="rounded-lg outline-0 border-gray-600 border-3 "
             placeholder="Digite o modelo" value={modeloAparelho} onChange={(e)=>setModelo(e.target.value)}/>

            <h3 className="text-base font-semibold">Descrição do Defeito: </h3>
            <input required type="text" className="rounded-lg outline-0 border-gray-600 border-3 " 
            placeholder="Digite o defeito" value={defeito} onChange={(e)=>setDefeito(e.target.value)}/>

            <button type="submit" className=" text-lg ml-auto m-2 mr-6 rounded-md box-border p-2 border-gray-700 border-2 hover:border-sky-100 hover:border-2">Adicionar</button>
        </form>
    )
}