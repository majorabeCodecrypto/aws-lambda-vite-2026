'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, Zap, Database, CheckCircle2 } from 'lucide-react';

export default function Landing() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: any[] = [];
    const particleCount = 50;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      canvasWidth: number;
      canvasHeight: number;

      constructor(width: number, height: number) {
        this.canvasWidth = width;
        this.canvasHeight = height;
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > this.canvasWidth) this.x = 0;
        if (this.x < 0) this.x = this.canvasWidth;
        if (this.y > this.canvasHeight) this.y = 0;
        if (this.y < 0) this.y = this.canvasHeight;
      }

      draw() {
        ctx!.fillStyle = `rgba(153, 69, 255, ${this.opacity})`;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(canvas.width, canvas.height));
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(153, 69, 255, ${0.1 * (1 - distance / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-10 opacity-40"
        style={{ background: 'radial-gradient(circle at 20% 50%, rgba(153, 69, 255, 0.1) 0%, transparent 50%)' }}
      />

      {/* Navigation */}
      <nav className="relative z-50 border-b border-neutral-800 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-purple-400 via-purple-600 to-blue-600 bg-clip-text text-transparent">
            ⚡ HASH
          </div>
          <Link
            href="/app"
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/20"
          >
            Launch App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 pt-20 pb-10">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-8 lg:space-y-10">
              <div className="space-y-6 animate-fade-in">
                <div className="inline-block">
                  <div className="px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/5 backdrop-blur-sm">
                    <span className="text-sm font-medium text-purple-300">⚙️ Powered by Solana</span>
                  </div>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-tight">
                  <span className="block">Verify File</span>
                  <span className="block">
                    <span className="bg-gradient-to-r from-purple-400 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                      Integrity Forever
                    </span>
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-neutral-400 max-w-xl leading-relaxed font-light">
                  Store immutable file hashes on Solana blockchain. Verify document authenticity with cryptographic certainty. Fast, secure, decentralized.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-delayed">
                <Link
                  href="/app"
                  className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl font-bold text-base transition-all duration-300 transform hover:scale-105 shadow-xl shadow-purple-500/25 flex items-center justify-center gap-2"
                >
                  Start Storing Hashes
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="#how-it-works"
                  className="px-8 py-4 border border-neutral-700 hover:border-purple-500/50 rounded-xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm hover:bg-purple-500/5"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-4">
                {[
                  { icon: '⚡', label: 'Instant', value: 'Verification' },
                  { icon: '🔐', label: 'Immutable', value: 'Storage' },
                  { icon: '🌐', label: 'Fully', value: 'Decentralized' },
                ].map((item, i) => (
                  <div key={i} className="group">
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{item.icon}</div>
                    <div className="text-xs text-neutral-500 group-hover:text-purple-400 transition-colors">{item.label}</div>
                    <div className="font-semibold text-sm">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Visual Element */}
            <div className="hidden lg:flex items-center justify-center relative h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-3xl blur-3xl" />
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="w-80 h-80 relative">
                  {/* Animated rings */}
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="absolute inset-0 rounded-full border border-purple-500/30"
                      style={{
                        animation: `spin ${10 + i * 5}s linear infinite`,
                        width: `${100 - i * 25}%`,
                        height: `${100 - i * 25}%`,
                        left: `${i * 12.5}%`,
                        top: `${i * 12.5}%`,
                      }}
                    />
                  ))}

                  {/* Center circle */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-40 h-40 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-full flex items-center justify-center border border-purple-500/50 shadow-2xl shadow-purple-600/20">
                      <div className="absolute inset-2 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-full flex items-center justify-center">
                        <Shield className="w-16 h-16 text-purple-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fade-in {
            animation: fade-in 0.8s ease-out;
          }

          .animate-fade-in-delayed {
            animation: fade-in 0.8s ease-out 0.2s both;
          }
        `}</style>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
              Why Choose Hash Registry
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Built for developers who demand transparency, security, and speed
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Instant hash storage and verification on Solana',
              },
              {
                icon: Shield,
                title: 'Cryptographically Secure',
                description: 'SHA-256 hashes with blockchain immutability',
              },
              {
                icon: Database,
                title: 'Permanently Stored',
                description: 'No server dependencies, truly decentralized',
              },
              {
                icon: CheckCircle2,
                title: 'Easy to Use',
                description: 'Simple upload interface, powerful verification',
              },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="group p-6 rounded-2xl border border-neutral-800 hover:border-purple-500/50 bg-neutral-900/50 hover:bg-neutral-900/80 transition-all duration-300 backdrop-blur-sm hover:shadow-xl hover:shadow-purple-500/10"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="mb-4 inline-block p-3 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg group-hover:from-purple-600/40 group-hover:to-blue-600/40 transition-all">
                    <Icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-neutral-400 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
              How It Works
            </h2>
            <p className="text-neutral-400 text-lg">Three simple steps to hash security</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Upload File',
                description: 'Select any file. Your browser hashes it instantly using SHA-256.',
              },
              {
                step: '02',
                title: 'Store Hash',
                description: 'Send the hash to Solana blockchain. Get immutable proof instantly.',
              },
              {
                step: '03',
                title: 'Verify Forever',
                description: 'Check if any file matches a registered hash. Prove authenticity.',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="mb-6">
                  <div className="text-6xl font-black text-purple-600/30 mb-2">{item.step}</div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-neutral-400">{item.description}</p>
                </div>

                {i < 2 && (
                  <div className="hidden md:block absolute right-0 top-8 w-8 h-8 -mr-16">
                    <ArrowRight className="w-full h-full text-purple-600/50" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">
                Built for Trust
              </h2>
              <p className="text-neutral-400 text-lg mb-8">
                In a world of deepfakes and document fraud, cryptographic proof matters. Hash Registry gives you the tools to prove authenticity with blockchain-backed certainty.
              </p>

              <ul className="space-y-4">
                {[
                  'Prove document authenticity in seconds',
                  'Detect file tampering immediately',
                  'Create audit trails for compliance',
                  'No central authority or servers',
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-300">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-blue-400" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-96 hidden lg:flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10 rounded-3xl blur-3xl" />
              <div className="relative text-center">
                <div className="text-7xl mb-4">🔐</div>
                <p className="text-neutral-400 font-light">Cryptographically Verifiable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">
            Ready to Secure Your Files?
          </h2>
          <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto">
            Start storing and verifying file hashes on Solana blockchain today. No registration required.
          </p>

          <Link
            href="/app"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl shadow-purple-500/25"
          >
            Launch App
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-neutral-800 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-xl font-black bg-gradient-to-r from-purple-400 to-blue-600 bg-clip-text text-transparent mb-2">
                ⚡ HASH
              </div>
              <p className="text-neutral-500 text-sm">Solana-powered file integrity verification</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Network</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Solana
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    Status
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-sm text-neutral-500">
            <p>© 2026 Hash Registry. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-purple-400 transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
