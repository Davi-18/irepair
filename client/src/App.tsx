import { BrowserRouter, Routes, Route } from 'react-router';
import { Outlet} from "react-router";
import { PrivateRoute } from './routes/PrivateRoute';
import { AuthProvider } from './contexts/AuthContext';
import DashboardPage from './components/DashboardPage';
import ServiceOrdersPage from './components/ServiceOrdersPage';
import ClientsPage from './components/ClientsPage';
import Header from "./components/Header";
import Login from './components/Login';
import Register from './components/Register';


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
            <AuthProvider>
                <Routes>
                    <Route element={<MainLayout />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Route>
                    <Route element={<PrivateRoute />}>
                        <Route element={<MainLayout />}>
                            <Route path="/" element={<DashboardPage />} />
                            <Route path="/clients" element={<ClientsPage />} />
                            <Route path="/service-orders" element={<ServiceOrdersPage />} />
                        </Route>
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}


export default App;


