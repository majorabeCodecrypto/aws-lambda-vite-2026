import * as anchor from "@coral-xyz/anchor";
import * as crypto from "crypto";
import * as fs from "fs";
import assert from "assert";

describe("program", () => {
  anchor.setProvider(anchor.AnchorProvider.env());

  const PROGRAM_ID = new anchor.web3.PublicKey("5fTS7KUSAudsmTd7fZDYuPai5af4kWgvP2dmbP3aqhaF");
  const provider = anchor.AnchorProvider.env();
  const connection = provider.connection;

  // Load IDL
  const idl = JSON.parse(fs.readFileSync("./target/idl/solana_hash_registry.json", "utf-8"));

  it("Program is deployed", async () => {
    // Check that the program exists
    const accountInfo = await connection.getAccountInfo(PROGRAM_ID);
    assert(accountInfo !== null, "Program account should exist");
    assert(accountInfo.executable, "Program should be executable");
    console.log("✓ Program deployed at:", PROGRAM_ID.toBase58());
  });

  it("IDL loads correctly", async () => {
    assert(idl.instructions, "IDL should have instructions");
    assert(idl.instructions.length > 0, "IDL should have at least one instruction");

    const storeHashInstr = idl.instructions.find((i: any) => i.name === "store_hash");
    assert(storeHashInstr, "IDL should have store_hash instruction");
    console.log("✓ IDL contains store_hash instruction");
  });

  it("Can derive hash record PDA", async () => {
    const hash = crypto.randomBytes(32);

    const [pda, bump] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("hash_record"), hash],
      PROGRAM_ID
    );

    assert(pda !== null, "PDA should be derived");
    assert(bump >= 0 && bump <= 255, "Bump should be valid");
    console.log("✓ PDA derived:", pda.toBase58());
    console.log("  Bump:", bump);
  });

  it("Multiple PDAs are unique", async () => {
    const hash1 = crypto.randomBytes(32);
    const hash2 = crypto.randomBytes(32);

    const [pda1] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("hash_record"), hash1],
      PROGRAM_ID
    );

    const [pda2] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("hash_record"), hash2],
      PROGRAM_ID
    );

    assert(!pda1.equals(pda2), "Different hashes should produce different PDAs");
    console.log("✓ Each hash produces unique PDA");
  });
});
