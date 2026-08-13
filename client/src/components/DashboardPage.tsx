import { useEffect, useState } from "react";
import { getAllServiceOrders } from "../Services/serviceOrderService";
import ServiceCard from "./ServiceCard";
import StatusTag from "./StatusTag";
import type { ServiceOrderStatus, ServiceOrder } from "../types";

const DashboardPage = () => {
    //cria state para lista de tarefas
    const [serviceOrdersList, setOrders] = useState<ServiceOrder[]>([]);
    //filtro de status para o card
    const [filter, setFilter] = useState<ServiceOrderStatus | null>(null)
    //states para gerenciar erro 
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    function countOrdersPerStatus(status: ServiceOrderStatus) {
        let num = 0;
        if (serviceOrdersList) {
            for (let i = 0; i < serviceOrdersList.length; i++){
                if(serviceOrdersList[i].status===status){
                    num++;
                }
            }

        }
        return num
    }

    useEffect(() => {
        async function fetchServiceOrders() {
            try {
                const serviceOrdersList = await getAllServiceOrders();
                setOrders(serviceOrdersList);
            }
            catch (e) {
                setError("Erro ao buscar as ordens:" + e);
            } finally {
                setIsLoading(false);
            }
        }
        fetchServiceOrders();
    }, [])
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

        <h2 className="self-center text-3xl">Dashboard Ordens de Serviço</h2>
        {/* div contendo dados sobre o numero de OS */}
        <div className="grid grid-cols-3 gap-5 mx-10">
            {/* monta um pequno card para cada valor*/}
            {/* verifica se a lista esta vazia para mostrar zero, coloca o total ocupando a primeira linha inteira */}
            <div className="col-span-3 flex flex-col items-center py-4 rounded-2xl bg-slate-800 border-2 border-slate-700/50 shadow-xl/20
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 hover:border-slate-600 ">
                <p className=" text-xl">Total</p>
                <p className="text-3xl">{serviceOrdersList ? serviceOrdersList.length: 0}</p>
            </div>

            <div className="flex flex-col items-center py-4 rounded-2xl bg-slate-800 border-2 border-slate-700/50 shadow-xl/20
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 hover:border-slate-600 ">
                <p className=" text-lg">Aberta</p>
                <p className="text-2xl">{countOrdersPerStatus("open")}</p>
            </div>
            <div className="flex flex-col items-center py-4 rounded-2xl bg-slate-800 border-2 border-slate-700/50 shadow-xl/20
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 hover:border-slate-600 ">
                <p className=" text-lg">Em Andamento</p>
                <p className="text-2xl">{countOrdersPerStatus("inProgress")}</p>
            </div>
            <div className="flex flex-col items-center py-4 rounded-2xl bg-slate-800 border-2 border-slate-700/50 shadow-xl/20
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 hover:border-slate-600 ">
                <p className=" text-lg">Finalizada</p>
                <p className="text-2xl">{countOrdersPerStatus("done")}</p>
            </div>

        </div>
        {/* botão para filtar as tags por status */}
        {!filter ? (
            <button className="ml-4 text-lg w-20 rounded-3xl size-10 border-2 border-gray-700 hover:border-sky-100
            transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50"
                onClick={() => setFilter("open")}>Filtrar:</button>
        ) : (

            <div className="ml-4 flex px-2 py-1 align-middle rounded-3xl bg-slate-800 self-start">
                <p className="text-lg self-center">Filtrar:</p>
                <StatusTag status={filter} setStatusCallback={setFilter} />
                <button className="self-center rounded-2xl size-8 text-lg 
                hover:bg-gray-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50"
                    onClick={() => setFilter(null)}>{"\u{2715}"}</button>
            </div>
        )
        }
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Caso o filtro seja nulo usa o map para mostars os cards normalmente, do contrario, filtra a lista antes */}
            {!filter ? serviceOrdersList.map((order) => (
                <ServiceCard
                    key={order.id}
                    {...order}
                    canUpdate={false}
                />
            )) :
                serviceOrdersList.filter(order => order.status === filter).map((order) => (
                    <ServiceCard
                        key={order.id}
                        {...order}
                        canUpdate={false}
                    />
                ))}
        </div>
    </>);
}

export default DashboardPage;