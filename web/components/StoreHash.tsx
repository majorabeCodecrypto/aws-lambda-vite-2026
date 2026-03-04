"use client";

import { useState, useRef } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { AnchorProvider, Program, Idl } from "@coral-xyz/anchor";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { hashFile } from "@/lib/hash";
import { getHashRecordPDA, getProgramId } from "@/lib/solana";
import idl from "@/lib/idl/program.json";

export function StoreHash(): React.ReactElement {
  const { connection } = useConnection();
  const wallet = useWallet();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [hash, setHash] = useState<string>("");
  const [signature, setSignature] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setSignature("");
    setFileName(file.name);

    try {
      setLoading(true);
      const hashBytes = await hashFile(file);
      const hashHex = Array.from(hashBytes)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      setHash(hashHex);

      // Check if already exists
      const pda = getHashRecordPDA(hashBytes);
      const account = await connection.getAccountInfo(pda);

      if (account) {
        setError("This hash is already registered on-chain");
        setLoading(false);
        return;
      }

      // Store hash
      if (!wallet.publicKey || !wallet.signTransaction) {
        setError("Please connect your wallet");
        setLoading(false);
        return;
      }

      const provider = new AnchorProvider(
        connection,
        { publicKey: wallet.publicKey, signTransaction: wallet.signTransaction, signAllTransactions: wallet.signAllTransactions } as any,
        AnchorProvider.defaultOptions()
      );
      const program = new Program(idl as Idl, provider);

      const tx = await program.methods
        .storeHash(Array.from(hashBytes))
        .accounts({
          hashRecord: pda,
          authority: wallet.publicKey,
          systemProgram: "11111111111111111111111111111111",
        })
        .rpc();

      setSignature(tx);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      setError(`Error: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6">Store Hash</h2>

      <div className="space-y-4">
        <div>
          <Label htmlFor="file-upload" className="text-base font-medium">
            Select a file to hash
          </Label>
          <Input
            ref={fileInputRef}
            id="file-upload"
            type="file"
            onChange={handleFileSelect}
            disabled={loading}
            className="mt-2"
          />
        </div>

        {fileName && (
          <div className="text-sm text-muted-foreground">
            File: <span className="font-mono font-semibold">{fileName}</span>
          </div>
        )}

        {hash && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">SHA-256 Hash:</Label>
            <div className="font-mono text-xs break-all bg-muted p-3 rounded border">
              {hash}
            </div>
          </div>
        )}

        {signature && (
          <div className="space-y-2">
            <Badge className="bg-green-600">Success</Badge>
            <div>
              <Label className="text-sm font-medium">Transaction:</Label>
              <div className="font-mono text-xs break-all bg-muted p-3 rounded border mt-1">
                {signature}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded border border-destructive/20">
            {error}
          </div>
        )}

        <Button
          onClick={() => fileInputRef.current?.click()}
          disabled={loading || !wallet.publicKey}
          className="w-full"
        >
          {loading ? "Processing..." : "Select File"}
        </Button>

        {!wallet.publicKey && (
          <p className="text-sm text-muted-foreground text-center">
            Please connect your wallet to continue
          </p>
        )}
      </div>
    </Card>
  );
}
