import { User } from "../../generated/prisma/client";

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            PORT: string;
            DATABASE_URL: string;
            JWT_SECRET: string;
            JWT_ACCESS_EXPIRES_IN: ms.StringValue;
            JWT_REFRESH_EXPIRES_IN: ms.StringValue;
            NODE_ENV: "development" | "production" | "test";
        }
    }

    namespace Express {
        interface Request {
            user?: Pick<User, "id" | "email">;
        }
    }
}

export {};
