import { useEffect, useState } from "react";
import StatusTag from "./StatusTag";
import type { ServiceOrderStatus, CreateServiceOrderData, Client } from "../types";
import { createServiceOrder } from "../Services/serviceOrderService";
import { getAllClients } from "../Services/clientService";

interface NewOrderFormProps {
    reloadPage: () => void;
    setIsAdding: (b: boolean) => void;
}
const NewOrderForm = ({ reloadPage, setIsAdding }: NewOrderFormProps) => {
    //cria userStates para cada propriedade para serem lidos nos inputs
    const [clientId, setClientId] = useState(-1);
    const [device, setDevice] = useState("");
    const [issue, setIssue] = useState("");
    const [status, setStatus] = useState<ServiceOrderStatus>("open");

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [clientsList, setClientsList] = useState<Client[]>([]);

    //cria a ordem e adiciona usando a função herdada do app, impedindo que a pagina seja recarregada
    async function handleAddNewOrder(e: React.ChangeEvent<HTMLFormElement>) {
        e.preventDefault();
        //cria ordem com os dados colhidos no input
        const newServiceOrderData: CreateServiceOrderData = {
            clientId:clientId,
            device,
            issue,
            status
        }
        try {
            await createServiceOrder(newServiceOrderData);
        }
        catch (e) {
            alert("Erro ao criar nova OS:" + e)
        } finally {
            setIsAdding(false);
            reloadPage();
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
    }, []);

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
    return (
        <form onSubmit={handleAddNewOrder} className=" flex flex-col rounded-2xl m-4 px-3 py-2 pb-5 gap-2 bg-slate-800 border-2 border-slate-700/50 shadow-xl/20
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 hover:border-slate-600">
            <header className=" flex align-middle pb-2 m-3 justify-between border-b-2 border-gray-700">

                <select required value={clientId.toString()}
                    className="box-border p-2 text-2xl rounded-xl min-w-xs border-2 border-gray-700 focus:border-sky-100"
                    name="Clientes" onChange={(e) => setClientId(Number(e.target.value))}>
                    <option disabled value="-1">Selecione o Cliente</option>
                    {clientsList.map(client => (
                        <option key={client.id} value={client.id}>{client.name}</option>
                    ))}
                </select>

                <StatusTag status="open" setStatusCallback={setStatus} />
            </header>
            <h3 className="text-base font-semibold">Modelo do Aparelho: </h3>
            <input required type="text" className="rounded-2xl box-border p-2 outline-0 border-gray-600 border-3 focus:border-sky-100"
                placeholder="Digite o modelo" value={device} onChange={(e) => setDevice(e.target.value)} />

            <h3 className="text-base font-semibold">Descrição do Defeito: </h3>
            <input required type="text" className="rounded-2xl box-border p-2 outline-0 border-gray-600 border-3 focus:border-sky-100"
                placeholder="Digite o defeito" value={issue} onChange={(e) => setIssue(e.target.value)} />

            <button type="submit" className=" text-lg ml-auto m-2 mr-6 rounded-md box-border p-2 border-gray-700 border-2 hover:border-sky-100 
            transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50">Adicionar</button>
        </form>
    )
}

export default NewOrderForm;