import { Link, useLocation } from "react-router";

export function Header() {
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
            {/* essas funcionaliadaes serão movidas para as paginas enquanto isso o codigo permanece aqui para ser reaproveitado*/}

            {/* {/* se não tiver filtro gera um botão filtrar que ao ser clicado ativa o filtro 
              com o filtro gera um StatusTag com valor de filtro ao lado de uma opção para remover o filtro
            
        
            {/* Muda conteudo e hover quando o formulario esta aberto, para poder usar o botão para fecha-lo 
            <button className={` ml-8 mr-16 text-3xl rounded-md size-10 border-2 border-gray-700 
            ${!isAddingNewOrder ? "hover:border-sky-100" : "hover:border-red-700"} `}
                onClick={handleClickOnAdd}>{!isAddingNewOrder ? "+" : "\u{2715}"}</button> */}
        </header>
    );
}