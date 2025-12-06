"use client";

import { motion } from "framer-motion";
import { CheckCircle, AlertTriangle, Info } from "lucide-react";
import { AnalysisResult as ResultType } from "@/lib/detector";
import { cn } from "@/lib/utils";

interface AnalysisResultProps {
    result: ResultType;
    onReset: () => void;
}

export function AnalysisResult({ result, onReset }: AnalysisResultProps) {
    const isFake = !result.isReal;
    const percentage = Math.round(result.score * 100);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mx-auto space-y-8"
        >
            {/* Main Verdict Card */}
            <div
                className={cn(
                    "relative overflow-hidden rounded-3xl p-8 text-center border",
                    isFake
                        ? "bg-red-500/10 border-red-500/20"
                        : "bg-green-500/10 border-green-500/20"
                )}
            >
                <div className="relative z-10 flex flex-col items-center gap-4">
                    <div
                        className={cn(
                            "p-4 rounded-full",
                            isFake ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"
                        )}
                    >
                        {isFake ? (
                            <AlertTriangle className="w-12 h-12" />
                        ) : (
                            <CheckCircle className="w-12 h-12" />
                        )}
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2">
                            {isFake ? "Likely AI Generated" : "Likely Real Image"}
                        </h2>
                        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10">
                            <span className="text-white/60 text-sm">Confidence Score</span>
                            <span className={cn("font-bold", isFake ? "text-red-400" : "text-green-400")}>
                                {percentage}%
                            </span>
                        </div>
                    </div>
                </div>

                {/* Background Glow */}
                <div
                    className={cn(
                        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[100px] opacity-20 pointer-events-none",
                        isFake ? "bg-red-500" : "bg-green-500"
                    )}
                />
            </div>

            {/* Reasoning Section */}
            {isFake && result.reasoning.length > 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-4"
                >
                    <h3 className="text-xl font-semibold text-white px-2">Why we think so:</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {result.reasoning.map((reason, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                            >
                                <div className="flex items-start gap-3">
                                    <Info className="w-5 h-5 text-blue-400 mt-1 shrink-0" />
                                    <div>
                                        <h4 className="font-medium text-white mb-1">{reason.title}</h4>
                                        <p className="text-sm text-white/60 leading-relaxed">
                                            {reason.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}

            <div className="flex justify-center pt-8">
                <button
                    onClick={onReset}
                    className="px-8 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors"
                >
                    Analyze Another Image
                </button>
            </div>
        </motion.div>
    );
}
