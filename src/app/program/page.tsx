"use client";
import { ChangeEvent, FC, useState } from "react";
import {
  PublicKey,
  Transaction,
  TransactionInstruction,
} from "@solana/web3.js";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { programSchema } from "../../../common/zod/schema";

type FormDataType = {
  isSending: boolean;
  progAdd: string;
  progDataAdd: string;
};

const Program: FC = () => {
  const initFormData: FormDataType = {
    isSending: false,
    progAdd: "",
    progDataAdd: "",
  };
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();
  const [formData, setFormData] = useState<FormDataType>(initFormData);
  const { success } = programSchema.safeParse(formData);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleTransaction = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setFormData((pre) => ({ ...pre, isSending: true }));
    const parsed = programSchema.safeParse(formData);

    if (!parsed.success) {
      const errors = parsed.error.format();
      console.error("❌ Validation failed:", errors);
      alert("Validation failed: Check wallet address and amount.");
      return;
    }

    try {
      const { progAdd, progDataAdd } = formData;
      const programId = new PublicKey(progAdd);
      const progDataAddPubKey = new PublicKey(progDataAdd);

      if (!publicKey || !sendTransaction) {
        alert("Please connect the wallet and try!");
        return;
      }

      const instruction = new TransactionInstruction({
        keys: [
          {
            pubkey: progDataAddPubKey,
            isSigner: false,
            isWritable: true,
          },
        ],
        programId,
      });
      const txn = new Transaction().add(instruction);

      const signature = await sendTransaction(txn, connection);
      console.log("Transaction signature", signature);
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
        className="w-full max-w-xl mx-auto bg-white rounded-lg shadow-lg p-6 flex flex-col gap-4"
      >
        <h2 className="text-xl font-semibold text-[#4c1d95] text-center mb-2">
          Call Program
        </h2>

        {/* Receiver Address */}
        <div className="flex flex-col gap-1">
          <label htmlFor="toAdd" className="text-sm font-medium text-[#5b21b6]">
            Program Address
          </label>
          <input
            id="progAdd"
            name="progAdd"
            value={formData.progAdd}
            onChange={handleChange}
            className="border border-[#d5cafe] rounded px-3 py-2 text-gray-800 placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-[#b191fa] focus:border-[#b191fa]"
            placeholder="Enter program address"
            required
          />
        </div>

        {/* Amount */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="amount"
            className="text-sm font-medium text-[#5b21b6]"
          >
            Program Data Account Address
          </label>
          <input
            id="progDataAdd"
            name="progDataAdd"
            value={formData.progDataAdd}
            onChange={handleChange}
            className="border border-[#d5cafe] rounded px-3 py-2 text-gray-800 placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-[#b191fa] focus:border-[#b191fa]"
            placeholder="Enter program data address"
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
            Call
          </button>
        </div>
      </form>
    </div>
  );
};

export default Program;
