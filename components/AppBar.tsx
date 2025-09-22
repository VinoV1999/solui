"use client";
import { FC, useState } from "react";
import Image from "next/image";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

export const AppBar: FC = () => {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  const [isAirdropping, setIsAirdropping] = useState<boolean>(false);

  const handleAirDrop = async () => {
    try {
        if(!publicKey){
            alert("Please connect with your wallet and try again!")
            return;
        }
        setIsAirdropping(true);
        const signature = await connection.requestAirdrop(publicKey, 5 * LAMPORTS_PER_SOL);
        await connection.confirmTransaction(signature, 'confirmed');
        alert("Your devnet wallet cridet with 5 sol successfully!")
    } catch (error) {
        console.error('Airdrop Error -> ',error);
        alert("Airdrop failed: " + (error as Error).message);
    } finally {
        setIsAirdropping(false);
    }
  };
  return (
    <div className="w-screen p-4 flex justify-between items-center text-white bg-black">
      <Image alt="Solana_Logo" src="/solanaLogo.png" height={30} width={200} />
      <div className="flex items-center justify-center gap-2">
        {publicKey && (
          <button
            onClick={handleAirDrop}
            disabled={isAirdropping}
            className="disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer px-2 py-1 bg-white rounded text-black h-11"
          >
            Get 5 Sol(devnet)
            <p></p>
          </button>
        )}
      </div>
    </div>
  );
};
