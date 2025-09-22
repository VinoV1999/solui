"use client";
import { ChangeEvent, FC, useState } from "react";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { transactionSchema } from "../../../common/zod/schema";

type FormDataType = {
  isSending: boolean;
  toAdd: string;
  amount: number;
};

const TransferSol: FC = () => {
  const initFormData: FormDataType = {
    isSending: false,
    toAdd: "",
    amount: 0,
  };
  const { connection } = useConnection();
  const { publicKey, signTransaction } = useWallet();
  const [formData, setFormData] = useState<FormDataType>(initFormData);
  const { success } = transactionSchema.safeParse(formData);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((pre) => ({
      ...pre,
      [name]:
        name === "toAdd" ? value : isNaN(Number(value)) ? 0 : Number(value),
    }));
  };

  const handleTransaction = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setFormData((pre) => ({ ...pre, isSending: true }));
    const parsed = transactionSchema.safeParse({
      ...formData,
      amount: Number(formData.amount),
    });

    if (!parsed.success) {
      const errors = parsed.error.format();
      console.error("❌ Validation failed:", errors);
      alert("Validation failed: Check wallet address and amount.");
      return;
    }

    try {
      const { toAdd, amount } = formData;
      const receiverPubKey = new PublicKey(toAdd);
      const amtInLamports = amount * LAMPORTS_PER_SOL;

      if (!publicKey || !signTransaction) {
        alert("Please connect the wallet and try!");
        return;
      }

      const txn = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: receiverPubKey,
          lamports: amtInLamports,
        })
      );

      txn.feePayer = publicKey;
      txn.recentBlockhash = (await connection.getRecentBlockhash()).blockhash;

      // signing the txn with the private key from the wallet.
      const signed = await signTransaction(txn);

      // sending the txn and confirming it.
      const signature = await connection.sendRawTransaction(signed.serialize());
      await connection.confirmTransaction(signature, "confirmed");

      alert(`Transaction successfull! \n Txn Signature -> ${signature}`);
      setFormData(initFormData);
    } catch (err) {
      console.error("❌ Transaction error:", err);
      alert("Transaction failed: " + (err as Error).message);
    } finally {
      setFormData((pre) => ({ ...pre, isSending: false }));
    }
  };

  return (
    <div className="h-full w-full flex items-center justify-center">
      <form
        onSubmit={handleTransaction}
        className="w-full max-w-lg mx-auto bg-white rounded-lg shadow-lg p-6 flex flex-col gap-4"
      >
        <h2 className="text-xl font-semibold text-[#4c1d95] text-center mb-2">
          Transfer SOL
        </h2>

        {/* Receiver Address */}
        <div className="flex flex-col gap-1">
          <label htmlFor="toAdd" className="text-sm font-medium text-[#5b21b6]">
            Receiver Address
          </label>
          <input
            id="toAdd"
            name="toAdd"
            value={formData.toAdd}
            onChange={handleChange}
            className="border border-[#d5cafe] rounded px-3 py-2 text-gray-800 placeholder-gray-400
                 focus:outline-none focus:ring-2 focus:ring-[#b191fa] focus:border-[#b191fa]"
            placeholder="Enter wallet address"
            required
          />
        </div>

        {/* Amount */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="amount"
            className="text-sm font-medium text-[#5b21b6]"
          >
            Amount (in SOL)
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            value={formData.amount}
            onChange={handleChange}
            className="border border-[#d5cafe] rounded px-3 py-2 text-gray-800 placeholder-gray-400
                 focus:outline-none focus:ring-2 focus:ring-[#b191fa] focus:border-[#b191fa]"
            placeholder="e.g., 1"
            min="0"
            step="0.000001"
            required
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={() => setFormData(initFormData)}
            className="bg-[#ddd6fe] text-[#4c1d95] font-medium rounded px-4 py-2 
                 hover:bg-[#c4b5fd] transition"
          >
            Reset
          </button>

          <button
            type="submit"
            disabled={!success || formData.isSending}
            className="disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer 
                 bg-[#8b5cf6] text-white font-medium rounded px-4 py-2 
                 hover:bg-[#7c3aed] transition"
          >
            send
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransferSol;
