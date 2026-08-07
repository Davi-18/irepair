import { httpError } from "../../utils/httpError";
import type { Request, Response } from "express";
import { AuthService } from "./auth.service";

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
            const { token, user } = await authService.login(email, password);
            // Setando o cookie httpOnly
            res.cookie("token", token, {
                httpOnly: true, // JavaScript não consegue ler este cookie
                secure: false, // true em produção (exige HTTPS)
                sameSite: "lax", // 'strict' em produção
                maxAge: 60 * 60 * 1000, // 1 hora em milissegundos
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
        return res
            .status(200)
            .json({ message: "Logout realizado com sucesso" });
    };

    me = async (req: Request, res: Response) => {
        return res.status(200).json({ usuario: req.user });
    };
}
