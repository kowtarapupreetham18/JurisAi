import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Search, Copy, Check, Info, ArrowLeft } from 'lucide-react';
import { getRedactedText } from '../utils/apiHelper';

export default function RedactionModule() {
    const [inputText, setInputText] = useState("");
    const [redactedText, setRedactedText] = useState("");
    const [isScanning, setIsScanning] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    const sampleText = `DEED OF ASSIGNMENT

This Deed is made on January 6th, 2026, by JOHN DOE (the "Assignor"), residing at 123 BAKER STREET, LONDON, with Passport Number AB1234567, in favor of TECH CORP LTD (the "Assignee").

The Assignor hereby transfers all rights to PROJECT ALTIMA to the Assignee for the sum of $50,000.00. Payment was made to Account Number 0099-8877-6655.`;

    const handleScan = async () => {
        if (!inputText) return;
        setIsScanning(true);

        try {
            const result = await getRedactedText(inputText);
            setRedactedText(result);
        } catch (error) {
            console.error('Redaction Error:', error);
        } finally {
            setIsScanning(false);
        }
    };

    const clearAll = () => {
        setInputText("");
        setRedactedText("");
    };

    const copyRedacted = () => {
        navigator.clipboard.writeText(redactedText);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="py-8">
            <div className="max-w-4xl mx-auto px-4">

                {/* Workbench Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6 bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl shadow-slate-900/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl animate-pulse" />
                    <div className="relative z-10 flex items-center gap-5">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center text-white shadow-xl">
                            <Shield size={32} />
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-1 opacity-60 text-[10px] font-black uppercase tracking-[0.2em]">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                Security Protocol Alpha
                            </div>
                            <h1 className="text-3xl font-black tracking-tight mb-1">Redaction Suite</h1>
                            <p className="text-slate-400 font-medium text-sm">Secure sensitive legal information with AI.</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">

                    {/* Main Input Area */}
                    <div className="glass-card rounded-[2rem] p-8 border-slate-200 relative mb-8 bg-white shadow-xl">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Search size={14} /> {redactedText ? "Redacted Result" : "Document Content"}
                            </h2>
                            <div className="flex gap-2">
                                {!redactedText && (
                                    <button
                                        onClick={() => setInputText(sampleText)}
                                        className="text-[10px] font-black uppercase text-primary-600 bg-primary-50 px-3 py-1.5 rounded-lg hover:bg-primary-100 transition-all border border-primary-100"
                                    >
                                        Load Sample
                                    </button>
                                )}
                                <button
                                    onClick={clearAll}
                                    className="text-[10px] font-black uppercase text-slate-400 hover:text-red-500 transition-all"
                                >
                                    Clear All
                                </button>
                            </div>
                        </div>

                        <div className="relative">
                            <AnimatePresence mode="wait">
                                {redactedText ? (
                                    <motion.div
                                        key="redacted"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="w-full min-h-[300px] bg-slate-900 border border-slate-800 rounded-2xl px-6 py-6 font-mono text-lg leading-relaxed whitespace-pre-wrap text-slate-200"
                                    >
                                        {redactedText}
                                    </motion.div>
                                ) : (
                                    <textarea
                                        key="input"
                                        value={inputText}
                                        onChange={(e) => setInputText(e.target.value)}
                                        placeholder="Paste your legal document text here..."
                                        className="w-full h-[300px] bg-slate-50 border border-slate-200 rounded-2xl px-6 py-6 outline-none focus:ring-2 focus:ring-primary-500 transition-all font-mono text-lg leading-relaxed resize-none text-slate-800"
                                    />
                                )}
                            </AnimatePresence>

                            <AnimatePresence>
                                {isScanning && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-white/80 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center z-20"
                                    >
                                        <div className="relative w-20 h-20">
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                                className="w-full h-full border-4 border-slate-100 border-t-primary-600 rounded-full"
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center text-primary-600">
                                                <Shield size={32} className="animate-pulse" />
                                            </div>
                                        </div>
                                        <p className="mt-4 font-black text-slate-900 uppercase tracking-[0.2em] text-xs text-center px-4">AI is redacting your document...</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Controls */}
                        <div className="mt-6 flex flex-col sm:flex-row gap-4">
                            {!redactedText ? (
                                <button
                                    onClick={handleScan}
                                    disabled={!inputText || isScanning}
                                    className="flex-1 bg-slate-900 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 disabled:opacity-50"
                                >
                                    <Shield size={20} /> Redact PII Securely
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={copyRedacted}
                                        className="flex-1 bg-primary-600 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20"
                                    >
                                        {isCopied ? <Check size={20} /> : <Copy size={20} />}
                                        {isCopied ? "Copied!" : "Copy Redacted Text"}
                                    </button>
                                    <button
                                        onClick={() => setRedactedText("")}
                                        className="px-8 bg-slate-100 text-slate-600 rounded-2xl py-4 font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                                    >
                                        <ArrowLeft size={18} /> Modify Original
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Info Panel */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-indigo-50 rounded-3xl p-6 border border-indigo-100 flex gap-4">
                            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shrink-0">
                                <Shield size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-indigo-900 mb-1">Direct AI Redaction</h3>
                                <p className="text-indigo-700 text-xs leading-relaxed">Our AI analyzes the document and provides a fully redacted version in one step, ensuring no leakage of sensitive data.</p>
                            </div>
                        </div>
                        <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100 flex gap-4">
                            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shrink-0">
                                <Info size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-emerald-900 mb-1">Text-Only Interface</h3>
                                <p className="text-emerald-700 text-xs leading-relaxed">Optimized for reliability and speed by processing documents as pure text streams without complex parsing overhead.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
