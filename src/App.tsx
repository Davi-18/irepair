import { useState } from "react";
import { Header } from "./components/Header";
import  ServiceCard  from "./components/ServiceCard";
import { NewOrderForm } from "./components/NewOrderForm";
import type { ServiceOrder,ServiceOrderStatus } from "./types";

const App = () => {
    
    //cria state para lista de tarefas
    const [serviceOrdersList, setOrders] = useState<ServiceOrder[]>();
    //cria estado de edição, sera usado true para trazer o formulario a tela para ser preenchido
    const [isAddingNewOrder, setAdding] = useState(false);
    // Cria um eatado que monitora o filtro usado
    const [filter, setFilter] = useState("");

    //adiciona uma nova OS na lista apos as anteriores usando ?? para segurança do TS
    function adicionarOrder(order: ServiceOrder) {
        setOrders([...(serviceOrdersList ?? []), order]);
        setAdding(false);
    }
    // Remove uma ordem da lista usando como identificador a data, será atualizado no futuro para id quando conectar ao banco de dados
    function deleteOrder(id:number) {
        //seta a lista como sendo a lista antiga filtrando o elemento com a mesma data,
        setOrders((serviceOrdersList) => serviceOrdersList?.filter((order) => order.id !== id));
    }
    //Atualiza o status da ordem com dada data e grava a nova lista
    function updateStatus(id:number, status: ServiceOrderStatus ) {
        //Atualiza o status da ordem cuja data é igual a recebida mantendo as outras
        const updatedOrders = serviceOrdersList?.map((order) =>
            order.id === id ? { ...order, status: status } : order,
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
                {filter === "" ? serviceOrdersList?.map((order) => (
                    <ServiceCard
                        key={order.id}
                        {...order}
                        deleteOrder={() => deleteOrder(order.id)}
                        updateStatus={(status:ServiceOrderStatus) =>
                            updateStatus(order.id, status)
                        }
                    />
                )) :
                    serviceOrdersList?.filter(order => order.status === filter).map((order) => (
                        <ServiceCard
                            key={order.id}
                            {...order}
                            deleteOrder={() => deleteOrder(order.id)}
                            updateStatus={(status: ServiceOrderStatus) =>
                                updateStatus(order.id, status)
                            }
                        />
                    ))}
            </main>
        </>
    );
}

export default App;