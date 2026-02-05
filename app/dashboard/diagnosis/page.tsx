"use client"

import { useState } from "react"
import { VoiceInput } from "@/components/diagnosis/voice-input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, AlertTriangle, ArrowRight, ShoppingCart } from "lucide-react"

export default function DiagnosisPage() {
    const [result, setResult] = useState<any>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleVoiceResult = async (text: string) => {
        setIsProcessing(true);
        // Simulate AI processing delay
        setTimeout(() => {
            setResult({
                issue: "Hydraulic Seal Failure",
                confidence: "High (92%)",
                summary: "The description indicates a leak in the main piston seal, likely caused by wear or contamination. Pressure drop confirms loss of containment.",
                parts: [
                    { name: "Seal Kit - Main Piston", sku: "SK-992-A", price: "$45.00", stock: "In Stock" },
                    { name: "Hydraulic Fluid (5L)", sku: "HF-5L-PREM", price: "$22.50", stock: "In Stock" }
                ],
                action: "Replace seals immediately to prevent pump damage."
            });
            setIsProcessing(false);
        }, 2000);
    };

    const reset = () => {
        setResult(null);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
            <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold tracking-tight">AI Diagnosis</h2>
                <p className="text-muted-foreground">
                    Use voice or camera to identify mechanical issues instantly.
                </p>
            </div>

            {!result && (
                <Card className="border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <CardContent className="pt-6">
                        <VoiceInput onResult={handleVoiceResult} isProcessing={isProcessing} />
                    </CardContent>
                </Card>
            )}

            {result && (
                <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
                    <Card className="border-blue-200 dark:border-blue-900 bg-blue-50/20 dark:bg-slate-900">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                                    <CardTitle className="text-xl">Diagnosis: {result.issue}</CardTitle>
                                </div>
                                <Badge variant="outline" className="bg-white dark:bg-slate-800">{result.confidence}</Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                {result.summary}
                            </p>
                            <div className="p-4 bg-orange-100 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                                <span className="font-semibold text-orange-800 dark:text-orange-200">Recommended Action:</span> {result.action}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Recommended Parts</CardTitle>
                            <CardDescription>Based on the diagnosis, you may need these parts.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {result.parts.map((part: any, idx: number) => (
                                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-white dark:bg-slate-950">
                                        <div>
                                            <div className="font-medium">{part.name}</div>
                                            <div className="text-xs text-muted-foreground">SKU: {part.sku}</div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <Badge variant="success" className="bg-green-100 text-green-800 hover:bg-green-200 border-green-200">{part.stock}</Badge>
                                            <span className="font-bold">{part.price}</span>
                                            <Button size="sm" variant="outline">Add</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                        <div className="p-6 pt-0 flex justify-end gap-3">
                            <Button variant="ghost" onClick={reset}>New Diagnosis</Button>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                <ShoppingCart className="mr-2 h-4 w-4" /> Order All Parts
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
