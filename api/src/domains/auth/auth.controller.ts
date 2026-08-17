import { httpError } from "../../utils/httpError.js";
import type { Request, Response } from "express";
import { AuthService } from "./auth.service.js";
import ms from "ms";
const authService = new AuthService();

export class AuthController {
    register = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body;
            const user = await authService.register(email, password);
            return res.status(201).json(user);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    login = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body;
            const { token, user, refreshToken } = await authService.login(
                email,
                password,
            );
            // Setando o cookie httpOnly
            res.cookie("token", token, {
                httpOnly: true, // JavaScript não consegue ler este cookie
                secure: false, // true em produção (exige HTTPS)
                sameSite: "lax", // 'strict' em produção
                maxAge: ms(
                    process.env.JWT_ACCESS_EXPIRES_IN,
                ) as unknown as number,
            });
            res.cookie("refresh", refreshToken, {
                httpOnly: true, // JavaScript não consegue ler este cookie
                secure: false, // true em produção (exige HTTPS)
                sameSite: "lax", // 'strict' em produção
                maxAge: ms(
                    process.env.JWT_REFRESH_EXPIRES_IN,
                ) as unknown as number,
            });

            return res.status(200).json({ user });
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    logout = async (req: Request, res: Response) => {
        res.clearCookie("token");
        res.clearCookie("refresh");
        return res
            .status(200)
            .json({ message: "Logout realizado com sucesso" });
    };

    me = async (req: Request, res: Response) => {
        return res.status(200).json({ user: req.user });
    };

    refresh = async (req: Request, res: Response) => {
        try {
            const refreshToken = req.cookies?.refresh;
            const { newToken, user } = await authService.refresh(refreshToken);

            res.cookie("token", newToken, {
                httpOnly: true, // JavaScript não consegue ler este cookie
                secure: false, // true em produção (exige HTTPS)
                sameSite: "lax", // 'strict' em produção
                maxAge: ms(
                    process.env.JWT_ACCESS_EXPIRES_IN,
                ) as unknown as number,
            });

            return res.status(200).json({ user });
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };
}
