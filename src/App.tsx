import { Header } from "./components/Header"
import { ServiceCard } from "./components/ServiceCard"
import { NewOrderForm } from "./components/NewOrderForm"
export default function App() {
  return (
    <>
      <Header />
      <NewOrderForm />
      <main className="">
        <ServiceCard id={2} nomeCliente="nome" modeloAparelho="modelo" defeito="defeito" status="em andamento" />
        <ServiceCard id={2} nomeCliente="nome" modeloAparelho="modelo" defeito="defeito" status="em andamento" />
        <ServiceCard id={2} nomeCliente="nome" modeloAparelho="modelo" defeito="defeito" status="em andamento" />

      </main>
    </>
  )
}