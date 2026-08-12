import { useState } from "react"
import type { CreateClientData } from "../types";
import { createClient } from "../Services/clientService";

interface NewClientFormProps {
    reloadPage: () => void;
    setIsAdding: (b: boolean) => void;
}

const NewClientForm = ({ reloadPage, setIsAdding }: NewClientFormProps) => {
    const [clientName, setClientName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [clientEmail, setClientEmail] = useState("");

    async function handleAddNewClient(e: React.ChangeEvent<HTMLFormElement>) {
        e.preventDefault();
        const requestData: CreateClientData = {
            name: clientName,
            phone: phoneNumber,
            email: clientEmail
        }
        try {
            await createClient(requestData);
        } catch (e) {
            alert("Erro ao criar Cliente:\n" + e)
        } finally {
            setIsAdding(false);
            reloadPage();
        }
    }
    return (
        <form onSubmit={handleAddNewClient} className=" flex flex-col rounded-2xl m-4 px-3 py-2 pb-5 gap-2 bg-slate-800 border-2 border-slate-700/50 shadow-xl/20
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 hover:border-slate-600">
            <header className=" flex align-middle pb-2 m-3 justify-between border-b-2 border-gray-700">

                <input required type="text" className="rounded-2xl box-border p-2 text-2xl outline-0 border-gray-600 border-3 focus:border-sky-100"
                    placeholder="Digite o Nome" value={clientName} onChange={(e) => setClientName(e.target.value)} />

            </header>
            <h3 className="text-base font-semibold">Numero de telefone: </h3>
            <input required type="text" className="rounded-2xl box-border p-2 outline-0 border-gray-600 border-3 focus:border-sky-100"
                placeholder="31999999999" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />

            <h3 className="text-base font-semibold">Email: </h3>
            <input required type="text" className="rounded-2xl box-border p-2 outline-0 border-gray-600 border-3 focus:border-sky-100"
                placeholder="example@email.com" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} />

            <button type="submit" className=" text-lg ml-auto m-2 mr-6 rounded-md box-border p-2 border-gray-700 border-2 
            hover:border-sky-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50">Adicionar</button>
        </form>
    )
}

export default NewClientForm;