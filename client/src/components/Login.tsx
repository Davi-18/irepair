import { useState} from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../contexts/AuthContext'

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
            <form onSubmit={handleSubmit} className=" flex flex-col rounded-2xl m-4 px-3 py-2 pb-5 gap-2 bg-slate-800">
                <h2 className="self-center text-3xl">Login</h2>

                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required 
                    className="rounded-2xl box-border p-2 text-2xl outline-0 border-gray-600 border-3 "/>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Senha" required 
                    className="rounded-2xl box-border p-2 text-2xl outline-0 border-gray-600 border-3 "/>
                
                {error && <p style={{ color: 'red' }}>{error}</p>}
                
                <button type="submit" disabled={isloading}
                    className=" text-lg ml-auto m-2 mr-6 rounded-md box-border p-2 border-gray-700 border-2 hover:border-sky-100 hover:border-2"
                    >{isloading ? 'Entrando...' : 'Entrar'}
                </button>
            </form>
        </div>
    )
}

export default Login;