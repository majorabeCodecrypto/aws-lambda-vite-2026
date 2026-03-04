"use client";

import { ClientOnly } from "@/components/ClientOnly";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { StoreHash } from "@/components/StoreHash";
import { VerifyHash } from "@/components/VerifyHash";
import Link from "next/link";

export default function AppPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-black sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter bg-gradient-to-r from-purple-400 via-purple-600 to-blue-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
            ⚡ HASH
          </Link>
          <ClientOnly fallback={<div className="w-40 h-10 bg-neutral-800 rounded" />}>
            <WalletMultiButton />
          </ClientOnly>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Title Section */}
        <section className="mb-16">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-600 bg-clip-text text-transparent">
            Hash Manager
          </h1>
          <p className="text-neutral-400 text-lg">
            Store and verify file hashes on Solana blockchain
          </p>
        </section>

        {/* Two Column Layout */}
        <ClientOnly>
          <div className="grid lg:grid-cols-2 gap-8">
            <StoreHash />
            <VerifyHash />
          </div>
        </ClientOnly>

        {/* Info Section */}
        <section className="mt-16 p-6 rounded-xl border border-neutral-800 bg-neutral-950/50 backdrop-blur">
          <h3 className="font-bold text-lg mb-4">How it works</h3>
          <ul className="space-y-2 text-neutral-400 text-sm">
            <li>✓ Your files are hashed locally in your browser using SHA-256</li>
            <li>✓ Hashes are stored permanently on the Solana blockchain</li>
            <li>✓ No files are ever uploaded - only cryptographic hashes</li>
            <li>✓ Verify any file by checking if its hash exists on chain</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
