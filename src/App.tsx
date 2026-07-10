import { useState } from "react";
import { Header } from "./components/Header"
import { ServiceCard } from "./components/ServiceCard"
import { NewOrderForm } from "./components/NewOrderForm"
import type { Order } from "./types/Order";


export default function App() {
  //cria state para lista de tarefas
  const [orders, setOrders] = useState<Order[]>();
  //cria estado de edição, sera usado true para trazer o formulario a tela para ser preenchido
  const [addingNewOrder,setAdding] = useState(false);

  //adiciona uma nova OS na lista apos as anteriores usando ?? para segurança do TS
  function adicionarOrder(order: Order) {
    setOrders([...(orders ?? []), order]);
    setAdding(false);
  }
  return (
    <>
      <Header setAdding={setAdding}/>
      {addingNewOrder && (<NewOrderForm adicionarOrder={adicionarOrder}/>)}
      <main className="">
        {orders?.map(order => (<ServiceCard {...order} />))}
      </main>
    </>
  )
}