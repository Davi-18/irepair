import NewClientForm from "./NewClientForm";
import ClientCard from "./ClientCard";
import type { Client } from "../types";
import { deleteClient, getAllClients } from "../Services/clientService";
import { useState, useEffect } from "react";
import { deleteServiceOrder, getAllServiceOrders } from "../Services/serviceOrderService";


const ClientsPage = () => {
const [clientsList, setClientsList] = useState<Client[]>([]);
    const [isAddingNewClient, setIsAddingNewClient] = useState(false);
    //estado que gerencia se esta ativado modo de deleção de clientes
    const [isDeleteModeOn, setDeleteMode] = useState(false);
    //estado de reload, valor sem importancia, somente regera a pagina
    const [reload, setReload] = useState(false);
    //states para gerenciar erro 
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    async function handleDeleteClient(id: number) {
        try {
            const idsOfOrdersAssocieted: number[]=[];
            const ordersList =await getAllServiceOrders();
            for(let i=0;i<ordersList.length;i++){
                if(ordersList[i].clientId===id)
                    idsOfOrdersAssocieted.push(ordersList[i].id);
            }
            for(let i=0; i<idsOfOrdersAssocieted.length;i++){
                await deleteServiceOrder(idsOfOrdersAssocieted[i]);
            }
            await deleteClient(id);

        } catch (e) {
            alert("Exlusão do Cliente falhou!:" + e)
        } finally {
            setDeleteMode(false);
            setReload(!reload);
        }

    }

    useEffect(() => {
        async function fetchClients() {
            try {
                const clients = await getAllClients();
                setClientsList(clients);
            } catch (e) {
                setError("Erro ao carregar os clientes disponiveis:\n" + e)
            } finally {
                setIsLoading(false);
            }
        }
        fetchClients();
    }, [reload]);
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
        <h2 className="self-center text-3xl">Clientes</h2>
        <div className="flex">
            {/* Muda conteudo e hover quando o formulario esta aberto, para poder usar o botão para fecha-lo  */}
            <button className={` mx-4 my-2 text-3xl rounded-lg size-12 border-2 border-gray-700
                ${!isAddingNewClient ? "hover:border-sky-100" : "hover:border-red-700"}
                transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 `}
                onClick={() => setIsAddingNewClient(!isAddingNewClient)}
            >{!isAddingNewClient ? "+" : "\u{2715}"}</button>
            <button onClick={() => setDeleteMode(!isDeleteModeOn)} className=" text-xl size-12 m-2 mr-6 rounded-lg box-border items-center
                 border-gray-700 border-2 hover:border-red-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50"
            >{!isDeleteModeOn ? "🗑️" : "\u{2715}"}</button>
        </div>

        <div>
            {isAddingNewClient &&
                <NewClientForm setIsAdding={setIsAddingNewClient} reloadPage={() => setReload(!reload)} />}

            {clientsList.map((client) => (
                <ClientCard
                    key={client.id}
                    {...client}
                    isDeleteModeOn={isDeleteModeOn}
                    handleDeleteClient={handleDeleteClient}
                />
            ))}
        </div>
    </>);
}

export default ClientsPage;