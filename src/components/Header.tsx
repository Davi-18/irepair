import { StatusTag } from "./StatusTag";
interface HeaderProps {
    setAdding: (b: boolean) => void;
    isAddingNewOrder: boolean;
    setFilter: (status: string) => void;
    filter: string;
}
export function Header({ setAdding, isAddingNewOrder, setFilter, filter }: HeaderProps) {
    function handleClickOnAdd() {
        setAdding(!isAddingNewOrder);
    }
    return (
        <header className="bg-slate-950 flex px-10 py-4 border-b-2 border-gray-700">
            <h1 className="text-5xl justify-self-start">iRepair</h1>
        
            {/* se não tiver filtro gera um botão filtrar que ao ser clicado ativa o filtro 
              com o filtro gera um StatusTag com valor de filtro ao lado de uma opção para remover o filtro*/}
            {filter === "" ? (
                <button className=" ml-auto text-lg w-20 rounded-md size-10 border-2 border-gray-700 hover:border-sky-100"
                    onClick={() => setFilter("Aberto")}>Filtrar</button>
                ):(
                
                <div className="ml-auto flex px-2 align-middle rounded-3xl bg-slate-800">
                    <StatusTag status={filter} updateStatus={setFilter}/>
                    <button className="self-center rounded-2xl size-8 text-lg hover:bg-gray-700"
                        onClick={()=>setFilter("")}>{"\u{2715}"}</button>
                </div>
                )
            }
        
            
            {/* Muda conteudo e hover quando o formulario esta aberto, para poder usar o botão para fecha-lo */}
            <button className={` ml-8 mr-16 text-3xl rounded-md size-10 border-2 border-gray-700 
            ${!isAddingNewOrder ? "hover:border-sky-100" : "hover:border-red-700"} `}
                onClick={handleClickOnAdd}>{!isAddingNewOrder ? "+" : "\u{2715}"}</button>
        </header>
    );
}