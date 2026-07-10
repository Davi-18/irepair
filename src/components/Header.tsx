interface HeaderProps{
    setAdding: (b:boolean)=>void
}
export function Header({setAdding}:HeaderProps) {
    function handleClickOnAdd(){
        setAdding(true);
    }
    return (
        <header className="bg-slate-950 flex px-10 py-4 justify-between border-b-2 border-gray-700">
            <h1 className="text-5xl">iRepair</h1>
            <button className="text-3xl rounded-md size-10 border-2 border-gray-700 hover:border-sky-100 "
            onClick={handleClickOnAdd}>+</button>
        </header>
    );
}