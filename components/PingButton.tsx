"use client";
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { PublicKey, Transaction, TransactionInstruction } from '@solana/web3.js';
import { FC } from 'react'
export const PingButton: FC = () => {
    const { connection } = useConnection();
    const { publicKey, sendTransaction } = useWallet();

    const onClick = async () => {
        if(!connection || !publicKey){
            console.error("Wallet not connected or connection unavailable");
            return
        }

        try {
            const programId = new PublicKey('ChT1B39WKLS8qUrkLvFDXMhEJ4F1XZzwUNHUt4AU9aVa');
            const programDataAccount = new PublicKey('Ah9K7dQ8EHaZqcAsgBW8w37yN2eAy3koFmUn4x3CJtod');
            const txn = new Transaction();
    
            const instruction = new TransactionInstruction({
                keys: [{
                    pubkey: programDataAccount,
                    isSigner: false,
                    isWritable: true
                }],
                programId
            })
    
            txn.add(instruction);

            const signature = await sendTransaction(txn, connection);
            console.log("Transaction signature", signature);
            
        } catch (error) {
            console.error(error);
        }
    }
    
	return (
		<div className="flex flex-col text-center items-center" onClick={onClick}>
			<button className="m-4 px-4 py-2 rounded text-lg bg-white cursor-pointer">Ping!</button>
		</div>
	)
}
