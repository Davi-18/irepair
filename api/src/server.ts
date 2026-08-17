import 'dotenv/config'
import { app } from './config/expressConfig.js';

// verifica se as variaveis de ambiente estão definidas 
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET não definido nas variáveis de ambiente')
}
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL não definido nas variáveis de ambiente')
}
const port=3000

app.listen(port, () => {
    console.log(`servidor: https://localhost:${port}`);
});
