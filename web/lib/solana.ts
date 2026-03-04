import { PublicKey, Connection } from "@solana/web3.js";
import { Program, AnchorProvider, Idl } from "@coral-xyz/anchor";
import { Buffer } from "buffer";
import idl from "./idl/program.json";

const RPC_ENDPOINT =
  process.env.NEXT_PUBLIC_SOLANA_RPC || "http://localhost:8899";
const PROGRAM_ID = new PublicKey("5fTS7KUSAudsmTd7fZDYuPai5af4kWgvP2dmbP3aqhaF");

export function getConnection(): Connection {
  return new Connection(RPC_ENDPOINT, "confirmed");
}

export function getProgram(provider: AnchorProvider): Program {
  return new Program(idl as Idl, provider);
}

export function getHashRecordPDA(hash: Uint8Array): PublicKey {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("hash_record"), Buffer.from(hash)],
    PROGRAM_ID
  );
  return pda;
}

export function getProgramId(): PublicKey {
  return PROGRAM_ID;
}
