
export function NewOrderForm(){
    return (
        <article className=" flex flex-col rounded-2xl m-4 px-3 py-2 pb-5 gap-2 bg-slate-800">
            <header className=" flex align-middle pb-2 m-3 justify-between border-b-2 border-gray-700">
                <input type="text" className="text-3xl rounded-lg outline-0 border-gray-600 border-3 " placeholder="Nome do Cliente"/>
                <select name="status">
                    <option value="Pendente">Pendente</option>
                    <option value="Em andamento">Em andamento</option>
                    <option value="Concluida">Concluida</option>
                </select>
            </header>
            <h3 className="text-base font-semibold">Modelo do Aparelho: </h3>
            <input type="text" className="rounded-lg outline-0 border-gray-600 border-3 " placeholder="Digite o modelo"/>
            <h3 className="text-base font-semibold">Descrição do Defeito: </h3>
            <input type="text" className="rounded-lg outline-0 border-gray-600 border-3 " placeholder="Digite o defeito" />

            <button className=" text-lg ml-auto m-2 mr-6 rounded-md box-border p-2 border-gray-700 border-2 hover:border-sky-100 hover:border-2">Adicionar</button>
        </article>
    )
}