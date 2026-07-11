import { useState } from "react";
interface StatusTagProps {
    status: string;
    updateStatus: (status: string) => void;
}
//Separa a logica da tag de status para melhor legibilidade
export function StatusTag({ status, updateStatus }: StatusTagProps) {
    //cria um estado que gerencia o menu de seleção de status
    const [isMenuOpen, setMenuOpen] = useState(false);
    //cria um estado local para alterar a aparencia quando usada no formulario de criação
    const [localStatus,setLocalStatus] = useState(status);

    return (
        <div className=" flex ml-auto relative">
            <span onClick={() => setMenuOpen(!isMenuOpen)} className={`self-center rounded-3xl  box-border px-4 border-4
                ${localStatus === "Aberto" && "text-lg bg-emerald-700 border-emerald-900"} 
                ${localStatus === "Em andamento" && "text-base bg-amber-600 border-amber-900"}
                ${localStatus === "Finalizado" && "text-lg bg-red-600 border-red-900"}`}>
                {localStatus}
            </span>

            {isMenuOpen && (
                <div className="absolute min-w-50 left-1/2 -translate-x-1/2 flex flex-col bg-slate-800 border-gray-700 border-2 rounded-2xl">
                    <span onClick={() => {
                        updateStatus("Aberto");
                        setLocalStatus("Aberto");
                        setMenuOpen(false);
                    }} className="m-2 rounded-3xl text-center box-border px-4 border-4 
                        text-lg bg-emerald-700 border-emerald-900">Aberto</span>

                    <span onClick={() => {
                        updateStatus("Em andamento");
                        setLocalStatus("Em andamento")
                        setMenuOpen(false)
                    }} className="m-2 rounded-3xl text-center box-border px-4 border-4 
                        text-base bg-amber-600 border-amber-900">Em andamento</span>

                    <span onClick={() => {
                        updateStatus("Finalizado");
                        setLocalStatus("Finalizado");
                        setMenuOpen(false);
                    }} className="m-2 rounded-3xl text-center box-border px-4 border-4 
                        text-lg bg-red-600 border-red-900">Finalizado</span>
                </div>
            )}
        </div>
    );
}