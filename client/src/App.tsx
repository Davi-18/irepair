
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


