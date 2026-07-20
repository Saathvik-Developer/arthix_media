"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  KeyRound, 
  Mail, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  Copy, 
  Check, 
  Eye, 
  EyeOff, 
  Send, 
  Server, 
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Info
} from "lucide-react";

export default function ResendSetupPage() {
  const [apiKey, setApiKey] = useState("");
  const [receiverEmail, setReceiverEmail] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchingStatus, setFetchingStatus] = useState(true);
  
  const [status, setStatus] = useState<{
    configured: boolean;
    apiKeyMasked: string;
    receiverEmail: string;
  } | null>(null);

  const [feedback, setFeedback] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const [copiedEnv, setCopiedEnv] = useState(false);

  useEffect(() => {
    fetchCurrentStatus();
  }, []);

  const fetchCurrentStatus = async () => {
    try {
      setFetchingStatus(true);
      const res = await fetch("/api/setup-resend");
      const data = await res.json();
      if (res.ok) {
        setStatus(data);
        if (data.receiverEmail) {
          setReceiverEmail(data.receiverEmail);
        }
      }
    } catch (err) {
      console.error("Failed to fetch status:", err);
    } finally {
      setFetchingStatus(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback({ type: null, message: "" });

    if (!apiKey.trim()) {
      setFeedback({
        type: "error",
        message: "Please enter a valid Resend API Key (starts with re_).",
      });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/setup-resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: apiKey.trim(),
          receiverEmail: receiverEmail.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setFeedback({
          type: "success",
          message: data.message,
        });
        setStatus({
          configured: true,
          apiKeyMasked: data.apiKeyMasked,
          receiverEmail: data.receiverEmail,
        });
        setApiKey("");
      } else {
        setFeedback({
          type: "error",
          message: data.message || "Failed to update API Key.",
        });
      }
    } catch (err) {
      setFeedback({
        type: "error",
        message: "Network error occurred while updating settings. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyEnvBlock = () => {
    const activeKey = apiKey.trim() || (status?.configured ? "re_your_api_key_here" : "re_your_api_key_here");
    const activeEmail = receiverEmail.trim() || status?.receiverEmail || "arthixmediaworks@gmail.com";
    const textToCopy = `RESEND_API_KEY="${activeKey}"\nCONTACT_RECEIVER_EMAIL="${activeEmail}"`;
    
    navigator.clipboard.writeText(textToCopy);
    setCopiedEnv(true);
    setTimeout(() => setCopiedEnv(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#08090A] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 font-sans selection:bg-orange-500 selection:text-white">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Top Warning Banner */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 sm:p-5 flex items-start gap-4 text-amber-200 shadow-lg backdrop-blur-md">
          <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm sm:text-base">
            <h3 className="font-semibold text-amber-300">Temporary Client Setup Route</h3>
            <p className="text-amber-200/90 text-sm">
              This page is designed for setting up and testing your Resend API Key. Once configured, all contact form submissions on the website will be delivered to your email. You can bookmark or remove this route before publishing.
            </p>
          </div>
        </div>

        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Client Onboarding Helper
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Resend Email Setup & API Configuration
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto">
            Follow our 4-step quick guide below to generate your Resend API Key and automatically connect your email address to the website lead notification system.
          </p>
        </div>

        {/* Current Connection Status Card */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Server className="w-5 h-5 text-orange-400" />
                Current System Status
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">Active environment configuration status</p>
            </div>
            {fetchingStatus ? (
              <span className="inline-flex items-center gap-2 text-xs text-zinc-400 bg-zinc-800 px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-zinc-400 animate-ping" />
                Checking status...
              </span>
            ) : status?.configured ? (
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-4 h-4" />
                API Key Active & Configured
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/30 px-3 py-1.5 rounded-full">
                <AlertCircle className="w-4 h-4" />
                API Key Missing or Unconfigured
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl border border-zinc-800/80 bg-zinc-950/50 space-y-1">
              <span className="text-xs text-zinc-400 font-medium">Configured API Key</span>
              <p className="font-mono text-zinc-200 text-sm font-semibold truncate">
                {status?.apiKeyMasked || "None (Using fallback)"}
              </p>
            </div>
            <div className="p-4 rounded-xl border border-zinc-800/80 bg-zinc-950/50 space-y-1">
              <span className="text-xs text-zinc-400 font-medium">Notification Receiver Email</span>
              <p className="font-mono text-zinc-200 text-sm font-semibold truncate">
                {status?.receiverEmail || "arthixmediaworks@gmail.com"}
              </p>
            </div>
          </div>
        </div>

        {/* 4-Step Instructions Grid */}
        <div className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Info className="w-6 h-6 text-orange-400" />
            How to Create & Connect Your Resend API Key
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Step 1 */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 space-y-4 hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-sm border border-orange-500/30">
                  01
                </span>
                <span className="text-xs text-zinc-500 font-medium">Free Account</span>
              </div>
              <h3 className="text-lg font-bold text-white">Create / Log in to Resend</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Go to <a href="https://resend.com" target="_blank" rel="noreferrer" className="text-orange-400 underline hover:text-orange-300">resend.com</a> and sign up for a free account. Resend provides up to 3,000 free emails per month.
              </p>
              <a
                href="https://resend.com/signup"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3.5 py-2 rounded-lg transition-all"
              >
                Open Resend Signup
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>
            </div>

            {/* Step 2 */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 space-y-4 hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-sm border border-orange-500/30">
                  02
                </span>
                <span className="text-xs text-zinc-500 font-medium">API Dashboard</span>
              </div>
              <h3 className="text-lg font-bold text-white">Generate an API Key</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Navigate to <strong>API Keys</strong> in the left sidebar, click <strong>Create API Key</strong>, set Name to <code className="text-orange-300 bg-zinc-800 px-1 py-0.5 rounded text-xs">Arthix Media</code> and select <strong>Full Access</strong>.
              </p>
              <a
                href="https://resend.com/api-keys"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3.5 py-2 rounded-lg transition-all"
              >
                Go to Resend API Keys
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>
            </div>

            {/* Step 3 */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 space-y-4 hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-sm border border-orange-500/30">
                  03
                </span>
                <span className="text-xs text-zinc-500 font-medium">Important Note</span>
              </div>
              <h3 className="text-lg font-bold text-white">Testing Email vs. Custom Domain</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                By default, Resend&apos;s testing sender (<code className="text-zinc-300">onboarding@resend.dev</code>) delivers emails <strong>only to the owner email</strong> used to create your Resend account. To send emails to any recipient or custom domain, add your domain in Resend under <strong>Domains</strong>.
              </p>
            </div>

            {/* Step 4 */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 space-y-4 hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-sm border border-orange-500/30">
                  04
                </span>
                <span className="text-xs text-zinc-500 font-medium">Instant Test</span>
              </div>
              <h3 className="text-lg font-bold text-white">Save & Verify Below</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Paste your API Key (<code className="text-zinc-300">re_...</code>) in the form below. Clicking <strong>Save & Test Connection</strong> will verify the key by sending a test email and saving it directly into the website environment.
              </p>
            </div>

          </div>
        </div>

        {/* Main Form Section */}
        <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 sm:p-10 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <KeyRound className="w-6 h-6 text-orange-400" />
              Configure & Test API Key
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              Updating this form will update your local runtime environment and <code className="text-orange-300 bg-zinc-800 px-1 py-0.5 rounded text-xs">.env</code> file immediately.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              
              {/* API Key Input */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-zinc-200">
                  Resend API Key <span className="text-orange-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <input
                    type={showApiKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="re_123456789_abcdefghijklmnopqrstuvwxyz"
                    className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-zinc-800 bg-zinc-950 text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 font-mono text-sm transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-white transition-colors"
                  >
                    {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-xs text-zinc-500">Starts with <code className="text-zinc-400">re_</code></p>
              </div>

              {/* Notification Email Input */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-zinc-200">
                  Target Notification Email Address <span className="text-orange-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    value={receiverEmail}
                    onChange={(e) => setReceiverEmail(e.target.value)}
                    placeholder="arthixmediaworks@gmail.com"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-zinc-800 bg-zinc-950 text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-sm transition-all"
                  />
                </div>
                <p className="text-xs text-zinc-500">All client inquiries from the contact form will be emailed here.</p>
              </div>

            </div>

            {/* Feedback Alert */}
            {feedback.type && (
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 text-sm ${
                  feedback.type === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
                )}
                <div className="space-y-1">
                  <p className="font-semibold">
                    {feedback.type === "success" ? "Success!" : "Connection Failed"}
                  </p>
                  <p className="text-xs sm:text-sm opacity-90">{feedback.message}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-zinc-950 font-bold text-base shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                  Testing API Key & Sending Test Email...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Save & Send Test Email Connection
                </>
              )}
            </button>
          </form>
        </div>

        {/* Deployment Environment Variables Helper */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-base font-bold text-white">Production Hosting Deployment Variables</h3>
              <p className="text-xs text-zinc-400">Copy these variables to your Vercel, Netlify, or hosting dashboard</p>
            </div>
            <button
              onClick={copyEnvBlock}
              className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3.5 py-2 rounded-lg transition-all cursor-pointer"
            >
              {copiedEnv ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Copied to Clipboard!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-zinc-400" />
                  Copy Environment Snippet
                </>
              )}
            </button>
          </div>

          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 font-mono text-xs text-orange-300 overflow-x-auto">
            <pre>
              {`RESEND_API_KEY="${apiKey.trim() || (status?.configured ? "re_your_api_key_here" : "re_your_api_key_here")}"\nCONTACT_RECEIVER_EMAIL="${receiverEmail.trim() || status?.receiverEmail || "arthixmediaworks@gmail.com"}"`}
            </pre>
          </div>
        </div>

        {/* Back to website footer link */}
        <div className="text-center pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            ← Return to Arthix Media Works Home
          </Link>
        </div>

      </div>
    </div>
  );
}
