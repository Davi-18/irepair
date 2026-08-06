import { useState } from "react";
import type { ServiceOrderStatus } from "../types";

interface StatusTagProps {
    status:ServiceOrderStatus ;
    setStatusCallback?: (status: ServiceOrderStatus) => void;
}
//Separa a logica da tag de status para melhor legibilidade
const StatusTag=({ status, setStatusCallback }: StatusTagProps) =>{
    //cria um estado que gerencia o menu de seleção de status
    const [isMenuOpen, setMenuOpen] = useState(false);
    //cria um estado local para alterar a aparencia quando usada no formulario de criação
    const [localStatus,setLocalStatus] = useState<ServiceOrderStatus>(status);

    return (
        <div className=" flex ml-2 relative">
            <span onClick={() => setMenuOpen(!isMenuOpen)} className={`self-center rounded-3xl  box-border px-4 border-4
                ${localStatus === "open" && "text-lg bg-emerald-700 border-emerald-900"} 
                ${localStatus === "in_progress" && "text-base bg-amber-600 border-amber-900"}
                ${localStatus === "done" && "text-lg bg-red-600 border-red-900"}`}>
                {localStatus === "open" && "Aberto"}
                {localStatus === "in_progress" && "Em Andamento"}
                {localStatus === "done"&& "Finalizado"}
            </span>

            {(isMenuOpen && setStatusCallback) && (
                <div className="absolute min-w-50 left-1/2 -translate-x-1/2 flex flex-col bg-slate-800 border-gray-700 border-2 rounded-2xl">
                    <span onClick={() => {
                        setStatusCallback("open");
                        setLocalStatus("open");
                        setMenuOpen(false);
                    }} className="m-2 rounded-3xl text-center box-border px-4 border-4 
                        text-lg bg-emerald-700 border-emerald-900">Aberto</span>

                    <span onClick={() => {
                        setStatusCallback("in_progress");
                        setLocalStatus("in_progress")
                        setMenuOpen(false)
                    }} className="m-2 rounded-3xl text-center box-border px-4 border-4 
                        text-base bg-amber-600 border-amber-900">Em andamento</span>

                    <span onClick={() => {
                        setStatusCallback("done");
                        setLocalStatus("done");
                        setMenuOpen(false);
                    }} className="m-2 rounded-3xl text-center box-border px-4 border-4 
                        text-lg bg-red-600 border-red-900">Finalizado</span>
                </div>
            )}
        </div>
    );
}
export default StatusTag;