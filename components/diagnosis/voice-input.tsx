"use client"

import { useState, useEffect } from "react"
import { Mic, MicOff, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface VoiceInputProps {
    onResult: (text: string) => void;
    isProcessing: boolean;
}

export function VoiceInput({ onResult, isProcessing }: VoiceInputProps) {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");

    // Simulation of voice recognition for visual demo
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isListening) {
            const phrases = [
                "Hydraulic leak...",
                "on the main piston...",
                "pressure dropping...",
                "need replacement seals."
            ];
            let i = 0;
            interval = setInterval(() => {
                if (i < phrases.length) {
                    setTranscript(prev => prev + " " + phrases[i]);
                    i++;
                } else {
                    setIsListening(false);
                    onResult(transcript + " " + phrases.join(" "));
                }
            }, 1000);
        } else {
            setTranscript("");
        }
        return () => clearInterval(interval);
    }, [isListening, onResult]);

    const toggleListening = () => {
        if (!isProcessing) setIsListening(!isListening);
    };

    return (
        <div className="flex flex-col items-center justify-center space-y-8 py-12">
            <div className="relative">
                {isListening && (
                    <>
                        <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20 animate-ping h-32 w-32 -m-6" />
                        <div className="absolute inset-0 rounded-full bg-blue-500 opacity-10 animate-pulse delay-75 h-48 w-48 -m-14" />
                    </>
                )}

                <Button
                    size="lg"
                    className={cn(
                        "h-20 w-20 rounded-full shadow-2xl transition-all duration-300 z-10",
                        isListening ? "bg-red-500 hover:bg-red-600 scale-110" : "bg-blue-600 hover:bg-blue-700"
                    )}
                    onClick={toggleListening}
                    disabled={isProcessing}
                >
                    {isProcessing ? (
                        <Loader2 className="h-8 w-8 animate-spin" />
                    ) : isListening ? (
                        <MicOff className="h-8 w-8" />
                    ) : (
                        <Mic className="h-8 w-8" />
                    )}
                </Button>
            </div>

            <div className="text-center space-y-2 max-w-md mx-auto min-h-[100px]">
                {isProcessing ? (
                    <p className="text-lg font-medium text-slate-600 animate-pulse">Analyzing with Gemini AI...</p>
                ) : isListening ? (
                    <div className="space-y-1">
                        <p className="font-semibold text-blue-600">Listening...</p>
                        <p className="text-xl text-slate-800 dark:text-slate-200">"{transcript}"</p>
                    </div>
                ) : (
                    <>
                        <h3 className="text-2xl font-bold">Describe the issue</h3>
                        <p className="text-muted-foreground">Tap the microphone and describe what you see or hear.</p>
                    </>
                )}
            </div>
        </div>
    );
}
