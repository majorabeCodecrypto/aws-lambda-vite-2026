"use client";

import { useState, useRef } from "react";
import { useConnection } from "@solana/wallet-adapter-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { hashFile } from "@/lib/hash";
import { getHashRecordPDA } from "@/lib/solana";

export function VerifyHash(): React.ReactElement {
  const { connection } = useConnection();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [hash, setHash] = useState<string>("");
  const [found, setFound] = useState(false);
  const [timestamp, setTimestamp] = useState<string>("");
  const [authority, setAuthority] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setFound(false);
    setTimestamp("");
    setAuthority("");
    setFileName(file.name);

    try {
      setLoading(true);
      const hashBytes = await hashFile(file);
      const hashHex = Array.from(hashBytes)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      setHash(hashHex);

      // Check if exists
      const pda = getHashRecordPDA(hashBytes);
      const account = await connection.getAccountInfo(pda);

      if (account) {
        setFound(true);
        // For now, just show that it was found
        // In a real app, we'd decode the account data to get timestamp and authority
        setTimestamp("Hash registered on-chain");
        setAuthority(account.owner.toBase58());
      } else {
        setFound(false);
      }
    } catch (err) {
      // Account doesn't exist
      setFound(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6">Verify Hash</h2>

      <div className="space-y-4">
        <div>
          <Label htmlFor="verify-file" className="text-base font-medium">
            Select a file to verify
          </Label>
          <Input
            ref={fileInputRef}
            id="verify-file"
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

        {found && (
          <div className="space-y-3 bg-green-50 dark:bg-green-950 p-4 rounded border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2">
              <Badge className="bg-green-600">✓ Registered</Badge>
            </div>

            <div>
              <Label className="text-sm font-medium">Registered on:</Label>
              <p className="text-sm mt-1 font-mono">{timestamp}</p>
            </div>

            <div>
              <Label className="text-sm font-medium">Authority:</Label>
              <p className="text-xs break-all font-mono mt-1">{authority}</p>
            </div>
          </div>
        )}

        {hash && !found && !loading && (
          <div className="text-sm bg-yellow-50 dark:bg-yellow-950 p-4 rounded border border-yellow-200 dark:border-yellow-800 text-yellow-900 dark:text-yellow-200">
            Hash not found - this file is not registered on-chain
          </div>
        )}

        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded border border-destructive/20">
            {error}
          </div>
        )}

        <Button
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
          className="w-full"
        >
          {loading ? "Verifying..." : "Select File"}
        </Button>
      </div>
    </Card>
  );
}
