"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Key, Mail, AlertCircle, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { COMPANY } from "@/lib/company";

export default function PortalLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/portal/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (data.success) {
        router.push("/portal");
        router.refresh();
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch {
      setError("Something went wrong. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-[var(--bg)] overflow-hidden px-4">
      {/* Background decoration & geometric pattern */}
      <div className="bg-islamic-pattern absolute inset-0 opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--gold)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--gold)]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Form Container */}
      <div className="w-full max-w-md bg-[var(--surface)] border border-[var(--border-gold)] backdrop-blur-md rounded-2xl p-8 relative z-10 shadow-2xl shadow-black/40">
        
        {/* Branding header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl border border-[var(--border-gold)] bg-gradient-to-br from-[#071326] to-[#0d213f] p-2 overflow-hidden flex items-center justify-center shadow-lg shadow-black/30 mx-auto mb-4">
            <Image
              src="/logo.png"
              alt="PK IT Consultants logo"
              width={64}
              height={64}
              priority
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-sans text-[10px] text-[var(--gold)] font-semibold tracking-[0.24em] uppercase block mb-1">
            DUBAI ENTERPRISE GATEWAY
          </span>
          <h2 className="font-serif font-bold text-2xl text-[var(--text)] tracking-tight">
            Client Portal Access
          </h2>
          <p className="text-xs text-[var(--muted)] mt-1.5 leading-relaxed">
            Log in to inspect milestones, access verified documents, and review invoices.
          </p>
        </div>

        {/* Error banner */}
        {error && (
          <div className="mb-6 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-lg text-xs flex items-center gap-2.5">
            <AlertCircle size={16} className="flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--gold)] pointer-events-none">
                <Mail size={16} />
              </span>
              <Input
                type="email"
                placeholder="client@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-10 text-xs bg-[var(--surface-2)] border-[var(--border-gold)] text-[var(--text)] focus:border-[var(--gold)]"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider">
                Password
              </label>
              <Link href="/portal/forgot-password" className="text-[11px] text-[var(--gold)] hover:underline font-semibold">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--gold)] pointer-events-none">
                <Key size={16} />
              </span>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="pl-10 pr-10 text-xs bg-[var(--surface-2)] border-[var(--border-gold)] text-[var(--text)] focus:border-[var(--gold)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--muted)] hover:text-[var(--text)]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between pt-1 select-none">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[var(--border-gold)] bg-[var(--surface-2)] text-[var(--gold)] focus:ring-0 w-3.5 h-3.5"
              />
              <span className="text-xs text-[var(--muted)] group-hover:text-[var(--text)] transition-colors">
                Remember this device
              </span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-gold-pill w-full justify-center py-3 text-xs tracking-wider"
          >
            {loading ? "Authenticating..." : "Access Portal"}
            {!loading && <ArrowRight size={14} />}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 pt-5 border-t border-[#D5AC42]/15 text-[11px] text-[#9CAAC0]">
          Need assistance? Contact your {COMPANY.name.split(" ")[0]} project manager.
        </div>
      </div>
    </div>
  );
}
