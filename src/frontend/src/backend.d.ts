import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TipPublic {
    id: string;
    title: string;
    difficulty: Difficulty;
    createdAt: bigint;
    tags: Array<string>;
    gameId: string;
    description: string;
    aiSummary: string;
    triedCount: bigint;
}
export enum Difficulty {
    Easy = "Easy",
    Hard = "Hard",
    Medium = "Medium"
}
export interface backendInterface {
    askQuestion(question: string, isPremiumUser: boolean): Promise<{
        __kind__: "Ok";
        Ok: string;
    } | {
        __kind__: "Err";
        Err: string;
    }>;
    getCallerPrincipal(): Promise<string>;
    getTip(id: string): Promise<TipPublic | null>;
    getTipsByGame(gameId: string): Promise<Array<TipPublic>>;
    isPremium(): Promise<boolean>;
    listTips(): Promise<Array<TipPublic>>;
    markTipTried(id: string): Promise<boolean>;
    searchTips(queryText: string): Promise<Array<TipPublic>>;
    searchTipsByGame(gameId: string, queryText: string): Promise<Array<TipPublic>>;
    setApiKey(key: string): Promise<void>;
    setPremiumStatus(principalKey: string, status: boolean): Promise<void>;
}
