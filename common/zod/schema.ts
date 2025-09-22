import z from "zod";

export const airdropToSchema = z.object({
    toAdd: z.string().min(40, "Invalid Solana Address").regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/, "Invalid Solana address"),
    amount: z.number({
        invalid_type_error: "Amount must be a number"
    }).max(5).positive("Amount must be greater then 0")
})

export const transactionSchema = z.object({
    toAdd: z.string().min(40, "Invalid Solana Address").regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/, "Invalid Solana address"),
    amount: z.number({
        invalid_type_error: "Amount must be a number"
    }).positive("Amount must be greater then 0")
})

export const programSchema = z.object({
    progAdd: z.string().min(40, "Invalid Solana Address").regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/, "Invalid Program address"),
    progDataAdd: z.string().min(40, "Invalid Solana Address").regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/, "Invalid Program Data address"),
})