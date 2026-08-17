// src/domains/auth/auth.service.ts
import bcrypt from "bcrypt";
import { prisma } from "../../config/prismaClient.js";
import { generateToken, verifyToken } from "../../utils/token.js";
import { httpError } from "../../utils/httpError.js"; // classe de erro customizada

const SALT_ROUNDS = 10;

export class AuthService {
    async register(email: string, password: string) {
        const foundUser = await prisma.user.findUnique({
            where: { email: email },
        });

        if (foundUser) {
            throw new httpError("Email já cadastrado", 409);
        }

        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        const user = await prisma.user.create({
            data: { email, passwordHash },
            select: { id: true, email: true }, // nunca retorne o hash da password
        });

        return user;
    }

    async login(email: string, password: string) {
        const user = await prisma.user.findUnique({
            where: { email },
        });
        if (!user) {
            throw new httpError("Credenciais inválidas", 401);
        }
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.passwordHash,
        );
        if (!isPasswordCorrect) {
            throw new httpError("Credenciais inválidas", 401);
        }
        const token = generateToken(
            { id: user.id, email: user.email },
            process.env.JWT_ACCESS_EXPIRES_IN,
        );
        const refreshToken = generateToken(
            { id: user.id, email: user.email },
            process.env.JWT_REFRESH_EXPIRES_IN,
        );

        return {
            token,
            refreshToken,
            user: { id: user.id, email: user.email },
        };
    }
    async refresh(refreshToken: string) {
        if (!refreshToken) {
            throw new httpError("TOken expirado ou inválido!", 401);
        }
        try {
            const payload = verifyToken(refreshToken);
            const user = { id: payload.id, email: payload.email };

            const newToken = generateToken(
                user,
                process.env.JWT_ACCESS_EXPIRES_IN,
            );

            return { newToken, user };
        } catch {
            throw new httpError("TOken expirado ou inválido!", 401);
        }
    }
}
