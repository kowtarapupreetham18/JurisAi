import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, ChevronRight, ChevronLeft, Save, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ContractCreation() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        contractType: 'Employment Agreement',
        partyA: '',
        partyB: '',
        date: new Date().toISOString().split('T')[0],
        terms: '',
        clauses: []
    });

    const contractTypes = [
        'Employment Agreement',
        'Non-Disclosure Agreement (NDA)',
        'Service Level Agreement (SLA)',
        'Partnership Agreement',
        'Real Estate Lease',
        'Lease Agreement',
        'Freelancing Agreement',
        'Sales Contract'
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const addClause = () => {
        setFormData(prev => ({
            ...prev,
            clauses: [...prev.clauses, { id: Date.now(), text: '' }]
        }));
    };

    const updateClause = (id, text) => {
        setFormData(prev => ({
            ...prev,
            clauses: prev.clauses.map(c => c.id === id ? { ...c, text } : c)
        }));
    };

    const removeClause = (id) => {
        setFormData(prev => ({
            ...prev,
            clauses: prev.clauses.filter(c => c.id !== id)
        }));
    };

    const generatePreview = () => {
        return `
${formData.contractType.toUpperCase()}

This Agreement is made on this ${formData.date} by and between:

PARTIES:
1. ${formData.partyA || '[FIRST PARTY NAME]'} (the "First Party")
2. ${formData.partyB || '[SECOND PARTY NAME]'} (the "Second Party")

GENERAL TERMS:
${formData.terms || 'The parties hereby agree to the terms as specified in the following clauses...'}

SPECIFIC CLAUSES:
${formData.clauses.map((c, i) => `${i + 1}. ${c.text || '[Clause text goes here]'}`).join('\n')}

IN WITNESS WHEREOF, the parties hereto have executed this Agreement as of the date first above written.

____________________          ____________________
Signature (First Party)        Signature (Second Party)
    `;
    };

    return (
        <div className="py-8">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                {/* Workbench Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6 bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl shadow-slate-900/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl animate-pulse" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-2 opacity-60 text-[10px] font-black uppercase tracking-[0.2em]">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Drafting AI Active
                        </div>
                        <h1 className="text-3xl font-black tracking-tight mb-2">Contract Workbench</h1>
                        <p className="text-slate-400 font-medium text-sm">Draft professional legal documents with AI assistance.</p>
                    </div>
                    <div className="flex gap-3 relative z-10">
                        <button className="bg-white/10 backdrop-blur-md border border-white/10 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-white/20 transition-all">
                            <Save size={18} /> Save Draft
                        </button>
                        <button className="bg-white text-slate-900 px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-100 transition-all shadow-xl shadow-white/10">
                            <Download size={18} /> Export PDF
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* Left: Input Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <div className="glass-card p-8 rounded-[2rem] border-slate-200 shadow-2xl shadow-slate-200/40">
                            <div className="flex items-center gap-2 mb-6 text-primary-600 bg-primary-50 w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                <FileText size={14} /> Step {step} of 2
                            </div>

                            {step === 1 ? (
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Primary Contract Type</label>
                                        <select
                                            name="contractType"
                                            value={formData.contractType}
                                            onChange={handleInputChange}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all font-medium text-slate-800"
                                        >
                                            {contractTypes.map(type => <option key={type} value={type}>{type}</option>)}
                                        </select>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">First Party</label>
                                            <input
                                                type="text"
                                                name="partyA"
                                                placeholder="Organization or Individual"
                                                value={formData.partyA}
                                                onChange={handleInputChange}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-all font-medium"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Second Party</label>
                                            <input
                                                type="text"
                                                name="partyB"
                                                placeholder="Organization or Individual"
                                                value={formData.partyB}
                                                onChange={handleInputChange}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-all font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Effective Date</label>
                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleInputChange}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-all font-medium"
                                        />
                                    </div>

                                    <button
                                        onClick={() => setStep(2)}
                                        className="w-full bg-slate-900 text-white rounded-xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all mt-4"
                                    >
                                        Next Logic & Clauses <ChevronRight size={18} />
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Core Terms / Background</label>
                                        <textarea
                                            name="terms"
                                            rows="4"
                                            placeholder="Briefly describe the purpose of this agreement..."
                                            value={formData.terms}
                                            onChange={handleInputChange}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-all font-medium resize-none"
                                        />
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <label className="block text-sm font-bold text-slate-700">Custom Clauses</label>
                                            <button
                                                onClick={addClause}
                                                className="text-primary-600 hover:text-primary-700 text-xs font-bold flex items-center gap-1 bg-primary-50 px-2 py-1 rounded-lg"
                                            >
                                                <Plus size={14} /> Add Clause
                                            </button>
                                        </div>
                                        <div className="space-y-3">
                                            {formData.clauses.map((clause, index) => (
                                                <div key={clause.id} className="relative">
                                                    <textarea
                                                        value={clause.text}
                                                        onChange={(e) => updateClause(clause.id, e.target.value)}
                                                        placeholder={`Clause ${index + 1} content...`}
                                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pr-10 focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm font-medium resize-none"
                                                        rows="2"
                                                    />
                                                    <button
                                                        onClick={() => removeClause(clause.id)}
                                                        className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setStep(1)}
                                        className="w-full bg-slate-100 text-slate-600 rounded-xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all mt-4"
                                    >
                                        <ChevronLeft size={18} /> Back to Basics
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* AI Tips Section */}
                        <div className="bg-slate-900/5 border border-slate-200/60 rounded-[2rem] p-8 mt-8">
                            <h3 className="font-bold flex items-center gap-2 mb-3 text-slate-900">
                                <FileText size={20} /> Intelligent Drafting Insights
                            </h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-6">
                                Be specific with dates and penalties. For Employment contracts, ensure you specify the notice period clearly to avoid future disputes.
                            </p>
                            <div className="bg-slate-900/5 rounded-xl p-3 text-[10px] font-black uppercase tracking-[0.2em] text-center text-slate-400">
                                Jurisdiction: Global Standard
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Live Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="sticky top-24 h-fit"
                    >
                        <div className="bg-slate-900 rounded-[2rem] overflow-hidden shadow-2xl border border-slate-800">
                            <div className="bg-slate-800/50 px-6 py-5 flex items-center justify-between border-b border-slate-800">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-slate-700" />
                                    <div className="w-2 h-2 rounded-full bg-slate-700" />
                                    <div className="w-2 h-2 rounded-full bg-slate-700" />
                                    <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest ml-2">Live Document Preview</span>
                                </div>
                                <div className="text-slate-600 text-[10px] font-bold uppercase">v1.0-GEN</div>
                            </div>
                            <div className="p-8 h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                                <pre className="text-slate-400 font-mono text-sm whitespace-pre-wrap leading-relaxed">
                                    {generatePreview()}
                                </pre>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
