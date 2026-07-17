
import { BrowserRouter, Routes, Route } from 'react-router';
import { Header } from "./components/Header";
import { Outlet} from "react-router";
import DashboardPage from './components/DashboardPage';
import ServiceOrdersPage from './components/ServiceOrdersPage';
import ClientsPage from './components/ClientsPage';

const MainLayout = () => {
    return (
        <div>
            <Header/>
            <main className="flex flex-col gap-4 p-6">
                <Outlet /> 
            </main>
        </div>
    );
};
const App = () => {
    // //cria state para lista de tarefas
    // const [serviceOrdersList, setOrders] = useState<ServiceOrder[]>();
    // //cria estado de edição, sera usado true para trazer o formulario a tela para ser preenchido
    // const [isAddingNewOrder, setAdding] = useState(false);
    // // Cria um eatado que monitora o filtro usado
    // const [filter, setFilter] = useState("");

    
    // // Remove uma ordem da lista usando como identificador a data, será atualizado no futuro para id quando conectar ao banco de dados
    // function deleteOrder(id:number) {
    //     //seta a lista como sendo a lista antiga filtrando o elemento com a mesma data,
    //     setOrders((serviceOrdersList) => serviceOrdersList?.filter((order) => order.id !== id));
    // }
    // //Atualiza o status da ordem com dada data e grava a nova lista
    // function updateStatus(id:number, status: ServiceOrderStatus ) {
    //     //Atualiza o status da ordem cuja data é igual a recebida mantendo as outras
    //     const updatedOrders = serviceOrdersList?.map((order) =>
    //         order.id === id ? { ...order, status: status } : order,
    //     );

    //     setOrders(updatedOrders);
    // }

    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/clients" element={<ClientsPage />} />
                    <Route path="/service-orders" element={<ServiceOrdersPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}


export default App;


