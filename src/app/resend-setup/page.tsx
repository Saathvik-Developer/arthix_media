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
  ShieldAlert,
  Sparkles,
  Info,
  BookOpen,
  Globe,
  Layers,
  FileCode2,
  Lock,
  ArrowRight,
  LogIn,
  Zap
} from "lucide-react";

export default function ResendSetupPage() {
  const [activeTab, setActiveTab] = useState<"form" | "docs" | "hosting">("form");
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
  const [copiedCode, setCopiedCode] = useState(false);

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

  const sampleCodeSnippet = `import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'Arthix Leads <onboarding@resend.dev>',
  to: '${receiverEmail.trim() || status?.receiverEmail || "arthixmediaworks@gmail.com"}',
  subject: 'New Website Inquiry',
  html: '<p>You received a new lead submission!</p>',
});`;

  const copyCodeSnippet = () => {
    navigator.clipboard.writeText(sampleCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#08090A] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 font-sans selection:bg-orange-500 selection:text-white">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Top Warning Banner */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 sm:p-5 flex items-start gap-4 text-amber-200 shadow-lg backdrop-blur-md">
          <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm sm:text-base">
            <h3 className="font-semibold text-amber-300">Temporary Client Onboarding Helper</h3>
            <p className="text-amber-200/90 text-sm">
              Use this page to log into Resend, generate your API Key, and save it directly to the website environment.
            </p>
          </div>
        </div>

        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Client Setup Portal
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Resend Email Setup & API Configuration
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto">
            Connect your Resend account so all website contact inquiries deliver straight to your inbox.
          </p>
        </div>

        {/* Prominent Direct Resend Links Bar */}
        <div className="rounded-2xl border border-zinc-800 bg-gradient-to-r from-zinc-900/90 via-zinc-900/50 to-zinc-900/90 p-5 sm:p-6 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                Official Resend Links
              </h2>
              <p className="text-xs text-zinc-400">Click below to open Resend directly in a new tab</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
            <a
              href="https://resend.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-4 py-2.5 rounded-xl transition-all shadow-md hover:scale-[1.02] cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-orange-400" />
              Log In to Resend
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
            </a>

            <a
              href="https://resend.com/api-keys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-zinc-950 bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-500 hover:to-amber-500 px-4 py-2.5 rounded-xl transition-all shadow-md hover:scale-[1.02] cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              Direct to API Keys Page
              <ExternalLink className="w-3.5 h-3.5 text-zinc-950/70" />
            </a>
          </div>
        </div>

        {/* Current System Status Bar */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Environment Connection Status</h2>
              <p className="text-xs text-zinc-400">
                Active Key: <span className="font-mono text-zinc-200">{status?.apiKeyMasked || "Not Set"}</span> | Receiver: <span className="text-zinc-200">{status?.receiverEmail || "arthixmediaworks@gmail.com"}</span>
              </p>
            </div>
          </div>

          {fetchingStatus ? (
            <span className="inline-flex items-center gap-2 text-xs text-zinc-400 bg-zinc-800 px-3.5 py-2 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-zinc-400 animate-ping" />
              Checking...
            </span>
          ) : status?.configured ? (
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              Connected & Verified
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/30 px-3.5 py-2 rounded-lg">
              <AlertCircle className="w-4 h-4" />
              Needs Configuration
            </span>
          )}
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex items-center gap-2 border-b border-zinc-800 pb-1 overflow-x-auto">
          <button
            onClick={() => setActiveTab("form")}
            className={`px-4 py-2.5 rounded-t-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "form"
                ? "bg-orange-500/10 text-orange-400 border-b-2 border-orange-500"
                : "text-zinc-400 hover:text-white hover:bg-zinc-900/50"
            }`}
          >
            <KeyRound className="w-4 h-4" />
            1. Save & Test API Key
          </button>

          <button
            onClick={() => setActiveTab("docs")}
            className={`px-4 py-2.5 rounded-t-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "docs"
                ? "bg-orange-500/10 text-orange-400 border-b-2 border-orange-500"
                : "text-zinc-400 hover:text-white hover:bg-zinc-900/50"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            2. Google Login & API Key Guide
          </button>

          <button
            onClick={() => setActiveTab("hosting")}
            className={`px-4 py-2.5 rounded-t-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "hosting"
                ? "bg-orange-500/10 text-orange-400 border-b-2 border-orange-500"
                : "text-zinc-400 hover:text-white hover:bg-zinc-900/50"
            }`}
          >
            <Layers className="w-4 h-4" />
            3. Production Deployment Vars
          </button>
        </div>

        {/* TAB 1: FORM & LIVE TEST */}
        {activeTab === "form" && (
          <div className="space-y-6">
            
            {/* Quick 4-Step Summary Cards for Google Login */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-2">
                <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-xs">
                  01
                </span>
                <h4 className="text-sm font-bold text-white">Log in with Google</h4>
                <p className="text-xs text-zinc-400">
                  Open <a href="https://resend.com/login" target="_blank" rel="noopener noreferrer" className="text-orange-400 underline">resend.com/login</a> and click <strong>Continue with Google</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-2">
                <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-xs">
                  02
                </span>
                <h4 className="text-sm font-bold text-white">Open API Keys Page</h4>
                <p className="text-xs text-zinc-400">
                  Click <a href="https://resend.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-orange-400 underline">API Keys</a> in the left sidebar menu.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-2">
                <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-xs">
                  03
                </span>
                <h4 className="text-sm font-bold text-white">Create Key</h4>
                <p className="text-xs text-zinc-400">
                  Click <strong>Create API Key</strong>, name it <code className="text-zinc-300">Arthix</code>, and select <strong>Full Access</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-2">
                <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-xs">
                  04
                </span>
                <h4 className="text-sm font-bold text-white">Paste & Save Below</h4>
                <p className="text-xs text-zinc-400">
                  Copy the <code className="text-zinc-300">re_...</code> key and paste it in the form below.
                </p>
              </div>
            </div>

            {/* Main Interactive Form */}
            <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 sm:p-10 shadow-2xl relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <KeyRound className="w-6 h-6 text-orange-400" />
                  Save & Apply Your Resend API Key
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Pasting your API Key here will automatically test the connection and update your website environment.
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
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      >
                        {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <p className="text-xs text-zinc-500">Must start with <code className="text-zinc-400">re_</code></p>
                  </div>

                  {/* Receiver Email Input */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-zinc-200">
                      Target Lead Notification Email <span className="text-orange-500">*</span>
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
                    <p className="text-xs text-zinc-500">All contact form submissions will be emailed to this address.</p>
                  </div>

                </div>

                {/* Feedback Box */}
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
                        {feedback.type === "success" ? "Verification Successful!" : "Verification Error"}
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
                      Testing Key & Sending Test Email...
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
          </div>
        )}

        {/* TAB 2: STEP-BY-STEP DOCUMENTATION GUIDE WITH GOOGLE LOGIN */}
        {activeTab === "docs" && (
          <div className="space-y-8">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-orange-400" />
                Detailed Setup Guide (Google Login & API Key)
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                Follow these clean steps to log into Resend with your Google account and retrieve your API Key.
              </p>
            </div>

            {/* Steps Workflow List */}
            <div className="space-y-6">
              
              {/* Step 1 Card */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 font-extrabold flex items-center justify-center text-base border border-orange-500/30">
                      1
                    </span>
                    <h3 className="text-lg font-bold text-white">Log in using Google OAuth</h3>
                  </div>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                    Free 3,000 Emails / Month
                  </span>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  Click the button below to open the Resend login page. Click <strong>&quot;Continue with Google&quot;</strong> to sign in instantly with your Google email address.
                </p>

                <div className="p-4 rounded-xl border border-zinc-800/80 bg-zinc-950/80 flex items-center justify-between flex-wrap gap-3">
                  <span className="text-xs text-zinc-400 font-medium">Direct Anchor Link to Resend Login:</span>
                  <a
                    href="https://resend.com/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-4 py-2.5 rounded-lg transition-all"
                  >
                    <LogIn className="w-4 h-4 text-orange-400" />
                    Open Resend.com Login <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                  </a>
                </div>
              </div>

              {/* Step 2 Card */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 font-extrabold flex items-center justify-center text-base border border-orange-500/30">
                    2
                  </span>
                  <h3 className="text-lg font-bold text-white">Open the API Keys Page</h3>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  Once logged into your dashboard, click on <strong>API Keys</strong> in the left sidebar menu (or click our direct anchor link below).
                </p>

                <div className="p-4 rounded-xl border border-zinc-800/80 bg-zinc-950/80 flex items-center justify-between flex-wrap gap-3">
                  <div className="font-mono text-xs text-zinc-400 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>Dashboard <ArrowRight className="w-3 h-3 inline mx-1 text-zinc-500" /> Left Sidebar <ArrowRight className="w-3 h-3 inline mx-1 text-zinc-500" /> <strong>API Keys</strong></span>
                  </div>
                  <a
                    href="https://resend.com/api-keys"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-zinc-950 bg-orange-400 hover:bg-orange-500 px-3.5 py-2 rounded-lg transition-all"
                  >
                    Go Directly to API Keys <ExternalLink className="w-3.5 h-3.5 text-zinc-950/70" />
                  </a>
                </div>
              </div>

              {/* Step 3 Card */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 font-extrabold flex items-center justify-center text-base border border-orange-500/30">
                    3
                  </span>
                  <h3 className="text-lg font-bold text-white">Click &quot;Create API Key&quot;</h3>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  Click the <strong>Create API Key</strong> button in the top right corner. A modal will pop up:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 space-y-2">
                    <span className="text-orange-400 font-bold uppercase tracking-wider block">1. Key Name</span>
                    <p className="text-zinc-300">Enter a descriptive name (e.g. <code className="text-orange-300 bg-zinc-900 px-1 py-0.5 rounded">Arthix Media Website</code>).</p>
                  </div>
                  <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 space-y-2">
                    <span className="text-orange-400 font-bold uppercase tracking-wider block">2. Permission</span>
                    <p className="text-zinc-300">Select <strong>Full Access</strong> (recommended) or <strong>Sending Access</strong>.</p>
                  </div>
                </div>
              </div>

              {/* Step 4 Card */}
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 font-extrabold flex items-center justify-center text-base border border-amber-500/30">
                    4
                  </span>
                  <h3 className="text-lg font-bold text-amber-300">Copy Secret Key & Save in Step 1</h3>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  Click <strong>Add</strong>. Resend will show your secret API key (starts with <code className="text-orange-300 font-mono">re_</code>). Copy it, switch to the <button onClick={() => setActiveTab("form")} className="text-orange-400 underline font-bold cursor-pointer">Save & Test API Key</button> tab, paste it, and save!
                </p>

                <div className="p-4 rounded-xl border border-amber-500/20 bg-zinc-950/90 text-xs text-amber-200/90 space-y-1">
                  <p className="font-bold text-amber-300 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-amber-400" /> Security Tip:
                  </p>
                  <p>
                    Resend shows the key <strong>ONLY ONCE</strong> upon creation. Make sure to copy it right away!
                  </p>
                </div>
              </div>

            </div>

            {/* Code Implementation Preview */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <FileCode2 className="w-5 h-5 text-orange-400" />
                  Behind the Scenes: Code Implementation (Resend SDK)
                </div>
                <button
                  onClick={copyCodeSnippet}
                  className="inline-flex items-center gap-2 text-xs text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                  {copiedCode ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <pre className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 font-mono text-xs text-orange-300 overflow-x-auto">
                <code>{sampleCodeSnippet}</code>
              </pre>
            </div>

          </div>
        )}

        {/* TAB 3: HOSTING & DEPLOYMENT VARIABLES */}
        {activeTab === "hosting" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 backdrop-blur-xl space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">Production Hosting Deployment Variables</h3>
                  <p className="text-xs text-zinc-400">Copy these key-value pairs to your Vercel, Netlify, or server environment settings</p>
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
          </div>
        )}

        {/* Return to website homepage */}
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
