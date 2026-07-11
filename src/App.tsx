import { useState } from "react";
import { Header } from "./components/Header";
import { ServiceCard } from "./components/ServiceCard";
import { NewOrderForm } from "./components/NewOrderForm";

export default function App() {
    interface Order {
        data: Date;
        nomeCliente: string;
        modeloAparelho: string;
        defeito: string;
        status: string;
    }
    //cria state para lista de tarefas
    const [orders, setOrders] = useState<Order[]>();
    //cria estado de edição, sera usado true para trazer o formulario a tela para ser preenchido
    const [isAddingNewOrder, setAdding] = useState(false);
    // Cria um eatado que monitora o filtro usado
    const [filter, setFilter] = useState("");

    //adiciona uma nova OS na lista apos as anteriores usando ?? para segurança do TS
    function adicionarOrder(order: Order) {
        setOrders([...(orders ?? []), order]);
        setAdding(false);
    }
    // Remove uma ordem da lista usando como identificador a data, será atualizado no futuro para id quando conectar ao banco de dados
    function deleteOrder(data: Date) {
        //seta a lista como sendo a lista antiga filtrando o elemento com a mesma data,
        setOrders((orders) => orders?.filter((order) => order.data !== data));
    }
    //Atualiza o status da ordem com dada data e grava a nova lista
    function updateStatus(data: Date, status: string) {
        //Atualiza o status da ordem cuja data é igual a recebida mantendo as outras
        const updatedOrders = orders?.map((order) =>
            order.data === data ? { ...order, status: status } : order,
        );

        setOrders(updatedOrders);
    }

    return (
        <>
            <Header isAddingNewOrder={isAddingNewOrder} setAdding={setAdding} setFilter={setFilter} filter={filter}/>
            {isAddingNewOrder && (
                <NewOrderForm adicionarOrder={adicionarOrder} />
            )}
            <main>
                {/* Caso o filtro seja vazio usa o map para mostars os cards normalmente, do contrario, filtra a lista antes */}
                {filter === "" ? orders?.map((order) => (
                    <ServiceCard
                        key={order.data.getTime()}
                        {...order}
                        deleteOrder={() => deleteOrder(order.data)}
                        updateStatus={(status) =>
                            updateStatus(order.data, status)
                        }
                    />
                )) :
                    orders?.filter(order => order.status === filter).map((order) => (
                        <ServiceCard
                            key={order.data.getTime()}
                            {...order}
                            deleteOrder={() => deleteOrder(order.data)}
                            updateStatus={(status) =>
                                updateStatus(order.data, status)
                            }
                        />
                    ))}
            </main>
        </>
    );
}
