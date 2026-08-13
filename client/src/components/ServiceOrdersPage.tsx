import NewOrderForm from "./NewOrderForm";
import ServiceCard from "./ServiceCard";
import { deleteServiceOrder } from "../Services/serviceOrderService";
import { getAllServiceOrders } from "../Services/serviceOrderService";
import type { ServiceOrder } from "../types";
import { useEffect, useState } from "react";

const ServiceOrdersPage = () => {
    const [serviceOrdersList, setOrders] = useState<ServiceOrder[]>([]);
    const [isAddingNewOrder, setIsAddingNewOrder] = useState(false);
    //estado que gerencia se esta ativado modo de deleção de ordens
    const [isDeleteModeOn, setDeleteMode] = useState(false);
    //estado de reload, para quando remover ou adicionar recarregar o novo estado na tela, o valor não tem real importancia
    const [reload, setReload] = useState(false);
    //states para gerenciar erro 
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    async function handleDeleteOrder(id: number) {
        try {
            await deleteServiceOrder(id);
        } catch (e) {
            alert("Exclusão da Ordem Falhou!:" + e)
        } finally {
            setDeleteMode(false);
            setReload(!reload);
        }
    }

    useEffect(() => {
        async function fetchServiceOrders() {
            try {
                const serviceOrdersList = await getAllServiceOrders();
                setOrders(serviceOrdersList);
            }
            catch (e) {
                setError("Erro ao buscar as ordens:\n" + e);
            } finally {
                setIsLoading(false);
            }
        }
        fetchServiceOrders();
    }, [reload])
    if (isLoading) {
        return (<div className="flex align-middle justify-center">
            <p className="text-3xl text-gray-600">Carregando</p>
        </div>);
    }
    if (error) {
        return (<div className="flex align-middle justify-center">
            <p className="text-3xl text-red-500">{error}</p>
        </div>);
    }

    return (<>
        <h2 className="self-center text-3xl">Ordens de Serviço</h2>
        <div className="flex">
            {/* Muda conteudo e hover quando o formulario esta aberto, para poder usar o botão para fecha-lo  */}
            <button className={` mx-4 my-2 text-3xl rounded-lg size-12 border-2 border-gray-700
                ${!isAddingNewOrder ? "hover:border-sky-100" : "hover:border-red-700"}
                transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 `}
                onClick={() => setIsAddingNewOrder(!isAddingNewOrder)}
            >{!isAddingNewOrder ? "+" : "\u{2715}"}</button>
            <button onClick={() => setDeleteMode(!isDeleteModeOn)} className=" text-xl size-12 m-2 mr-6 rounded-lg box-border items-center
                 border-gray-700 border-2 hover:border-red-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50"
            >{!isDeleteModeOn ? "🗑️" : "\u{2715}"}</button>
        </div>

        <div>
            {isAddingNewOrder && <NewOrderForm setIsAdding={setIsAddingNewOrder} reloadPage={() => setReload(!reload)} />}
            {serviceOrdersList.map((order) => (
                <ServiceCard
                    key={order.id}
                    {...order}
                    isDeleteModeOn={isDeleteModeOn}
                    handleDeleteOrder={handleDeleteOrder}
                    canUpdate={true}
                />
            ))}
        </div>
    </>);
}

export default ServiceOrdersPage;