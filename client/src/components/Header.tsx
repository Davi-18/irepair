import { Link, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";

const Header =()=> {
    //pega a route atual para poder mudar o estilo do botão referente a pagina atual
    const location = useLocation();
    //pega o estado de autenticação
    const {isAuthenticated,logout} = useAuth();
    return (
        <header className="bg-slate-950 flex px-10 py-4 border-b-2 border-gray-700">
            <h1 className="text-5xl justify-self-start">iRepair</h1>

            <nav className="ml-auto mr-4">
                <Link className={`bg-slate-950 m-2 border-b-2 hover:border-sky-100 
                    ${location.pathname !== "/" ? "border-gray-700 text-xl text-gray-400 transition-all duration-200"
                        : " border-sky-100 text-2xl "}`}
                    to="/">Dashboard</Link>

                <Link className={`bg-slate-950 m-2 border-b-2 hover:border-sky-100 
                    ${location.pathname !== "/clients" ? "border-gray-700 text-xl text-gray-400 transition-all duration-200"
                        : " border-sky-100 text-2xl "}`}
                    to="/clients">Clientes</Link>

                <Link className={`bg-slate-950 m-2 border-b-2 hover:border-sky-100 
                    ${location.pathname !== "/service-orders" ? "border-gray-700 text-xl text-gray-400 transition-all duration-200"
                        : " border-sky-100 text-2xl "}`}
                    to="/service-orders">Ordens de Serviço</Link>
            </nav>
            {/* botão de logout se torna invísivel na tela de login */}
            <button onClick={logout} disabled={!isAuthenticated} className={` text-xl min-w-20 mr-2 rounded-lg box-border items-center
            border-gray-700 ${isAuthenticated ? "text-red-700 border-2 hover:border-2" :"text-slate-950"}
             hover:border-red-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50`}
                >Sair</button>
            
        </header>
    );
}
export default Header;