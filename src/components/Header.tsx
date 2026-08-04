import { Link, useLocation } from "react-router";

const Header =()=> {
    //pega a route atual para poder mudar o estilo do botão referente a pagina atual
    const location = useLocation();
    return (
        <header className="bg-slate-950 flex px-10 py-4 border-b-2 border-gray-700">
            <h1 className="text-5xl justify-self-start">iRepair</h1>

            <nav className="ml-auto mr-4">
                <Link className={`bg-slate-950 m-2 border-b-2 hover:border-sky-100 
                    ${location.pathname !== "/" ? "border-gray-700 text-xl text-gray-400"
                        : " border-sky-100 text-2xl "}`}
                    to="/">Dashboard</Link>

                <Link className={`bg-slate-950 m-2 border-b-2 hover:border-sky-100 
                    ${location.pathname !== "/clients" ? "border-gray-700 text-xl text-gray-400"
                        : " border-sky-100 text-2xl "}`}
                    to="/clients">Clientes</Link>

                <Link className={`bg-slate-950 m-2 border-b-2 hover:border-sky-100 
                    ${location.pathname !== "/service-orders" ? "border-gray-700 text-xl text-gray-400"
                        : " border-sky-100 text-2xl "}`}
                    to="/service-orders">Ordens de Serviço</Link>
            </nav>
        </header>
    );
}
export default Header;