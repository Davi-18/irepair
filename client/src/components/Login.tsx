import { useState} from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../contexts/AuthContext'
import { Link } from 'react-router'
const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [isloading, setIsLoading] = useState(false)

    const { login } = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(e: React.ChangeEvent<HTMLFormElement>) {
        e.preventDefault()
        setError(null)
        setIsLoading(true)

        try {
            await login(email, password)
            navigate('/')
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Error ao fazer login.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit} className="w-[40%] mx-auto my-10 flex flex-col rounded-2xl px-10 py-5 pb-10 gap-5 bg-slate-800 border-2 border-slate-700/50 shadow-xl/20
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50 hover:border-slate-600">
                <header className=" flex justify-center pb-2 m-3 gap-3 border-b-2 border-gray-700">
                    <h2 className="self-center text-3xl">Login</h2>
                </header>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required 
                    className="mt-10 mb-5 rounded-2xl box-border p-2 text-xl outline-0 border-gray-600 border-3 focus:border-sky-100 "/>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Senha" required 
                    className=" rounded-2xl box-border p-2 text-xl outline-0 border-gray-600 border-3 focus:border-sky-100"/>
                
                <Link className="ml-auto mb-10 text-blue-700 hover:underline cursor-pointer"
                to={"/register"}>Não possui uma conta?</Link>

                {error && <p style={{ color: 'red' }}>{error}</p>}
                
                <button type="submit" disabled={isloading}
                    className=" text-2xl self-auto mx-auto rounded-md box-border px-5 py-2 border-gray-700 border-2 
                    hover:border-sky-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl/50"
                    >{isloading ? 'Entrando...' : 'Entrar'}
                </button>
                
            </form>
        </div>
    )
}

export default Login;