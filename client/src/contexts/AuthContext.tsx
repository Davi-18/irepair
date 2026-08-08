/* eslint-disable react-refresh/only-export-components */
//desativa a regra do lint para permitir que useAuth seja exportado

import { createContext, useState, useEffect, useContext } from 'react'
import type { ReactNode } from 'react'
import { api } from '../Services/api'

interface User {
    id: number
    email: string
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    // Recupera sessão existente ao recarregar a página e adiciona um listener que recebe o evento de unauthorized da api
    useEffect(() => {
        async function loadSession() {
            try {
                const { data } = await api.get("/auth/me");
                setUser(data.user);
            } catch {
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        }
        const handleUnauthorized = () => {
            setUser(null);
        };
        window.addEventListener("unauthorized", handleUnauthorized);

        loadSession();

        //no desmonte do componente remove o listener para evitar problemas
        return () => {
            window.removeEventListener("unauthorized", handleUnauthorized);
        };
    }, []);

    async function login(email: string, password: string) {
        const response = await api.post('/auth/login', { email, password });
        setUser(response.data.user);

    }

    async function logout() {
        await api.post('/auth/logout');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: user !== null,
            isLoading,
            login,
            logout,
        }}>
            {children}
        </AuthContext.Provider>
    )
}


export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth deve ser usado dentro de um AuthProvider')
    return context
}
