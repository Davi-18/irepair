import jwt from "jsonwebtoken";

interface TokenPayload {
    id: number;
    email: string;
    iat?: number;
    exp?: number;
}

export function generateToken(payload: TokenPayload): string {
    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN , // ex: '1h', '7d', '15m'
    });
}

export function verifyToken(token: string): TokenPayload {
    // jwt.verify lança uma exceção se o token for inválido ou expirado
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as TokenPayload;
    return decoded;
}
