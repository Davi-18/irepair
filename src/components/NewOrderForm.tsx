import { useState } from "react";
import  StatusTag  from "./StatusTag";
import type {ServiceOrderStatus, CreateServiceOrderData } from "../types";
import { createServiceOrder } from "../Services/serviceOrderService";



const NewOrderForm = () => {
    //cria userStates para cada propriedade para serem lidos nos inputs
    const [client_id, setClientId] = useState(-1);
    const [device, setDevice] = useState("");
    const [issue, setIssue] = useState("");
    const [status, setStatus] = useState<ServiceOrderStatus>("open");

    //cria a ordem e adiciona usando a função herdada do app, impedindo que a pagina seja recarregada
    function handleAddNewOrder(e: React.ChangeEvent<HTMLFormElement>) {
        e.preventDefault();
        //cria ordem com os dados colhidos no input
        const newServiceOrderData: CreateServiceOrderData = {
            client_id,
            device,
            issue,
            status
        }
        createServiceOrder(newServiceOrderData);
        //limpa os inputs:
        setClientId(-1);
        setIssue("");
        setDevice("");
        setStatus("open");

    }
    
    return (
        <form onSubmit={handleAddNewOrder} className=" flex flex-col rounded-2xl m-4 px-3 py-2 pb-5 gap-2 bg-slate-800">
            <header className=" flex align-middle pb-2 m-3 justify-between border-b-2 border-gray-700">
                {/* TODO select client */}
                {/* <input required type="text" className="text-3xl rounded-lg outline-0 border-gray-600 border-3 "
                    placeholder="Nome do Cliente" value={}
                    onChange={(e) => setClientId(e.target.value)} /> */}

                <StatusTag status="open" setStatusCallback={setStatus}/>
            </header>
            <h3 className="text-base font-semibold">Modelo do Aparelho: </h3>
            <input required type="text" className="rounded-lg outline-0 border-gray-600 border-3 "
                placeholder="Digite o modelo" value={device} onChange={(e) => setDevice(e.target.value)} />

            <h3 className="text-base font-semibold">Descrição do Defeito: </h3>
            <input required type="text" className="rounded-lg outline-0 border-gray-600 border-3 "
                placeholder="Digite o defeito" value={issue} onChange={(e) => setIssue(e.target.value)} />

            <button type="submit" className=" text-lg ml-auto m-2 mr-6 rounded-md box-border p-2 border-gray-700 border-2 hover:border-sky-100 hover:border-2">Adicionar</button>
        </form>
    )
}

export default NewOrderForm;