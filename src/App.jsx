import React, { useState } from 'react';
import { Upload, Shield, Zap, Info, Cpu, CheckCircle, AlertTriangle, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
    const [file, setFile] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    // Dynamic Color Logic based on confidence score
    const getVerdictDesign = (score) => {
        if (score >= 90) return { color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500/20", icon: <CheckCircle className="text-green-500" />, shadow: "shadow-green-500/20" };
        if (score >= 71) return { color: "text-yellow-500", bg: "bg-yellow-500/10", border: "border-yellow-500/20", icon: <HelpCircle className="text-yellow-500" />, shadow: "shadow-yellow-500/20" };
        return { color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", icon: <AlertTriangle className="text-red-500" />, shadow: "shadow-red-500/20" };
    };

    const handleUpload = async (e) => {
        const uploadedFile = e.target.files[0];
        if (!uploadedFile) return;

        setFile(uploadedFile);
        setIsScanning(true);
        setError(null);
        setResult(null);

        const formData = new FormData();
        formData.append("video", uploadedFile);

        try {
            const response = await fetch("https://panicky-vincenzo-endorsed.ngrok-free.dev/api/v1/detector/scan", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const msg = await response.text();
                throw new Error(msg || "Server Error. Check backend logs.");
            }

            const data = await response.json();
            setResult(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsScanning(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white selection:bg-blue-500/30 font-sans">
            {/* Navbar */}
            <nav className="p-6 flex justify-between items-center border-b border-white/5 backdrop-blur-md sticky top-0 z-50 bg-[#0a0a0c]/80">
                <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
                    <div className="bg-blue-500 p-1 rounded-lg"><Zap size={20} className="text-white"/></div>
                    DeepFake<span className="text-blue-500">Detector</span>
                </div>
                <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
                    <a href="#" className="hover:text-white transition">Analyzer</a>
                    <a href="#" className="hover:text-white transition">API</a>
                    <a href="#" className="hover:text-white transition">Enterprise</a>
                </div>
                <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-blue-500 hover:text-white transition-all">
                    Get Started
                </button>
            </nav>

            <main className="max-w-6xl mx-auto px-6 py-12">
                {/* Hero */}
                <section className="text-center mb-16">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                        Detect Truth in the <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-400">Age of Synthetic Media</span>
                    </motion.h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto italic">
                        "Authentication is the primary defense against digital deception."
                    </p>
                </section>

                {/* Main Action Zone */}
                <section className="relative max-w-4xl mx-auto">
                    <div className={`absolute -inset-1 rounded-3xl blur opacity-20 animate-pulse ${result ? getVerdictDesign(result.score).bg : 'bg-blue-500'}`}></div>
                    <div className="relative bg-[#121216] border border-white/10 rounded-3xl p-12 text-center overflow-hidden">
                        
                        {!isScanning && !result && (
                            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                                <div className="inline-flex p-6 bg-blue-500/10 rounded-full text-blue-500 mb-6">
                                    <Upload size={48} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Upload Video for Analysis</h3>
                                <p className="text-gray-500 mb-8">MP4, MOV, up to 50MB (Free Tier Limit)</p>
                                <input type="file" onChange={handleUpload} className="hidden" id="fileInput" accept="video/*" />
                                <label htmlFor="fileInput" className="cursor-pointer bg-blue-500 px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform inline-block">
                                    Select Video File
                                </label>
                            </motion.div>
                        )}

                        {isScanning && (
                            <div className="py-12">
                                <Cpu className="mx-auto text-blue-500 animate-spin mb-4" size={40} />
                                <h3 className="text-xl font-mono text-blue-400">ANALYZING_TEMPORAL_PATTERNS...</h3>
                                <div className="w-full max-w-xs mx-auto h-1 bg-white/5 mt-4 rounded-full overflow-hidden">
                                    <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 1.5 }} className="h-full bg-blue-500 w-1/2" />
                                </div>
                            </div>
                        )}

                        {result && (
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-left">
                                <div className="flex flex-col md:flex-row gap-8 items-stretch">
                                    <div className={`p-8 rounded-2xl border ${getVerdictDesign(result.score).border} ${getVerdictDesign(result.score).bg} flex-1 shadow-2xl ${getVerdictDesign(result.score).shadow}`}>
                                        <div className="flex items-center gap-3 mb-4">
                                            {getVerdictDesign(result.score).icon}
                                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Forensic Verdict</span>
                                        </div>
                                        <h2 className={`text-5xl font-black mb-2 ${getVerdictDesign(result.score).color}`}>{result.label}</h2>
                                        
                                        <div className="h-3 w-full bg-black/20 rounded-full mt-6 overflow-hidden">
                                            <motion.div 
                                                className={`h-full ${getVerdictDesign(result.score).color.replace('text', 'bg')}`} 
                                                initial={{ width: 0 }} 
                                                animate={{ width: `${result.score}%` }} 
                                                transition={{ duration: 1, ease: "easeOut" }}
                                            />
                                        </div>
                                        <p className="mt-3 text-sm text-gray-300">Confidence Score: <span className="font-bold">{result.score}%</span></p>
                                    </div>

                                    <div className="flex flex-col gap-4 flex-1">
                                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                            <span className="block text-xs text-gray-500 uppercase font-bold mb-1">Analysis Engine</span>
                                            <span className="text-lg font-mono text-blue-300">{result.metadata?.engine || "Gemini 2.5 Flash Lite"}</span>
                                        </div>
                                        {result.score < 60 && result.score >= 40 && (
                                            <div className="bg-yellow-500/10 p-4 rounded-xl border border-yellow-500/20 flex gap-3">
                                                <AlertTriangle size={20} className="text-yellow-500 shrink-0" />
                                                <p className="text-xs text-yellow-200/80 italic">Inconclusive result. The model detected minor artifacts but could not confirm manipulation with high certainty.</p>
                                            </div>
                                        )}
                                        <button onClick={() => {setResult(null); setFile(null);}} className="mt-auto py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition font-bold text-sm uppercase tracking-widest">
                                            New Analysis
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {error && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                                <strong>Error:</strong> {error}
                            </motion.div>
                        )}
                    </div>
                </section>
            </main>

            <footer className="py-12 border-t border-white/5 text-center text-gray-600 text-xs">
                © 2026 DeepFake Detector • Advanced Neural Verification System
            </footer>
        </div>
    );
};

export default App;