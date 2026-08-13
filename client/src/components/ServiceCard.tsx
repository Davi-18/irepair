import { useEffect, useState } from "react";
import StatusTag from "./StatusTag";
import type { ServiceOrder, Client, ServiceOrderStatus, CreateServiceOrderData } from "../types";
import { getClientById } from "../Services/clientService";
import { updateServiceOrderById } from "../Services/serviceOrderService";

interface ServiceCardProps extends ServiceOrder {
    isDeleteModeOn?: boolean;
    handleDeleteOrder?: (id: number) => void;
    canUpdate:boolean;
}
const ServiceCard = ({ id, clientId, device, issue, status, createdAt, isDeleteModeOn, handleDeleteOrder, canUpdate }: ServiceCardProps) => {
    const [client, setClient] = useState<Client>();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    function handleDeleteButtonClick() {
        if (handleDeleteOrder) {
            handleDeleteOrder(id);
        }
    }

    async function handleUpdateStatus(newStatus: ServiceOrderStatus) {
        if (client) {
            const updatedServiceOrder: CreateServiceOrderData = {
                clientId: clientId,
                device,
                issue,
                status: newStatus
            }
            try {
                console.log(updatedServiceOrder);
                await updateServiceOrderById(id, updatedServiceOrder);
            } catch (e) {
                alert("Erro ao atualizar status!\n" + e);
            }
        }
    }
    // recebe o cliente associado ao card, coloca id no array somente para evitar problemas com o lint
    useEffect(() => {
        async function fetchClient() {
            try {
                const client = await getClientById(clientId);
                setClient(client);
            } catch (e) {
                setError("Não foi possivel carregar o cliente associado erro:" + e);
            } finally {
                setIsLoading(false)
            }
        }
        fetchClient()
    }, [clientId])
    if (isLoading) {
        return (<div className="flex items-center justify-center  rounded-2xl bg-linear-to-br from-slate-800 min-h-50 bg-slate-700">
            <p className="text-2xl text-gray-600 ">Carregando...</p>
        </div>)
    }
    if (error) {
        return (<p className="text-red-500">{error}</p>);
    }

    return (
        <article className={`flex flex-col rounded-2xl m-4 px-3 py-2 pr-10 pb-5 gap-2 
        bg-slate-800 border-2 shadow-xl/20 ${isDeleteModeOn ? " border-red-700/50 hover:border-red-600":"border-slate-700/50 hover:border-slate-600 "}
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 `}>
            <header className=" flex align-middle pb-2 m-3 gap-3 border-b-2 border-gray-700">
                <h2 className="text-3xl "> {client?.name}</h2>
                <p className="font-light text-lg ml-2 box-border p-0 ">{createdAt}</p>
                {/* Coloca o staus tag dentro de uma div para alinha corretamente */}
                <div className="ml-auto">
                    <StatusTag status={status} setStatusCallback={canUpdate ? handleUpdateStatus:undefined} />
                </div>
            </header>
            <h3 className="text-base font-semibold">Modelo do Aparelho: </h3>
            <p>{device} </p>
            <h3 className="text-base font-semibold">Descrição do Defeito: </h3>

            <p>{issue}</p>

            {/* ativa a opção de deletar */}
            {isDeleteModeOn && (<button onClick={handleDeleteButtonClick} className=" text-2xl ml-auto size-12 m-2 mr-6 rounded-md box-border p-2
             border-gray-700 border-2 hover:border-red-700 hover:border-2
             transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50">{"\u{2715}"}</button>)}

        </article>
    );
}

export default ServiceCard;