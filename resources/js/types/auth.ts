export type User = {
    id: number;
    username: string;
    created_at: string;
    updated_at: string;
    monthly_budget: string;
};

export type Auth = {
    user: User | null;
};
