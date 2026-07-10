import { useState } from "react";
import { Header } from "./components/Header"
import { ServiceCard } from "./components/ServiceCard"
import { NewOrderForm } from "./components/NewOrderForm"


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

  //adiciona uma nova OS na lista apos as anteriores usando ?? para segurança do TS
  function adicionarOrder(order: Order) {
    setOrders([...(orders ?? []), order]);
    setAdding(false);
  }
  // Remove uma ordem da lista usando como identificador a data, será atualizado no futuro para id quando conectar ao banco de dados
  function deleteOrder(data: Date) {
    //seta a lista como sendo a lista antiga filtrando o elemento com a mesma data,
    setOrders(orders => orders
      ?.filter(order => order.data !== data))
  }
  return (
    <>
      <Header isAddingNewOrder={isAddingNewOrder} setAdding={setAdding} />
      {isAddingNewOrder && (<NewOrderForm adicionarOrder={adicionarOrder} />)}
      <main className="">
        {orders?.map(order => (<ServiceCard {...order} deleteOrder={() => deleteOrder(order.data)} />))}
      </main>
    </>
  )
}