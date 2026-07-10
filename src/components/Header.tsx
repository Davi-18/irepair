interface HeaderProps{
    setAdding: (b:boolean)=>void;
    isAddingNewOrder:boolean;
}
export function Header({setAdding,isAddingNewOrder}:HeaderProps) {
    function handleClickOnAdd(){
        setAdding(!isAddingNewOrder);
    }
    return (
        <header className="bg-slate-950 flex px-10 py-4 justify-between border-b-2 border-gray-700">
            <h1 className="text-5xl">iRepair</h1>
            {/* Muda conteudo e hover quando o formulario esta aberto, para poder usar o botão para fecha-lo */}
            <button className={`text-3xl rounded-md size-10 border-2 border-gray-700 
            ${ !isAddingNewOrder ? "hover:border-sky-100" : "hover:border-red-700"} `}
                onClick={handleClickOnAdd}>{!isAddingNewOrder ? "+" :"\u{2715}" }</button>
        </header>
    );
}