declare global {
    namespace Express {
        interface User {
            id: string;
            google_id: string;
            first_name: string | null;
            last_name: string | null;
        }
    }
}

export {};