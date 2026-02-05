import { MOCKED_MACHINES } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Wrench, FileText, History, Mic, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

export default function MachineDetailPage({ params }: { params: { id: string } }) {
    const machine = MOCKED_MACHINES.find(m => m.id === params.id);

    if (!machine) {
        notFound();
    }

    return (
        <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
            {/* Header & Hero */}
            <div className="flex flex-col md:flex-row gap-6">
                <div className="relative w-full md:w-1/3 aspect-video rounded-xl overflow-hidden shadow-lg border-2 border-slate-100 dark:border-slate-800">
                    <Image
                        src={machine.image}
                        alt={machine.name}
                        fill
                        className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                        <Button variant="secondary" size="sm" asChild className="opacity-90 hover:opacity-100">
                            <Link href="/dashboard/machines">
                                <ArrowLeft className="mr-2 h-4 w-4" /> Back
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="flex-1 flex flex-col justify-between py-2">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-bold tracking-tight">{machine.name}</h1>
                            <Badge variant={machine.status === 'active' ? 'success' : 'warning'}>
                                {machine.status.toUpperCase()}
                            </Badge>
                        </div>
                        <p className="text-lg text-muted-foreground mb-4">{machine.model} • S/N: {machine.serialNumber}</p>

                        <div className="flex flex-wrap gap-4 text-sm">
                            <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-md">
                                <span className="font-semibold">Location:</span> {machine.location}
                            </div>
                            <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-md">
                                <span className="font-semibold">Last Service:</span> {machine.lastService}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <Button size="lg" className="flex-1 bg-blue-600 hover:bg-blue-700">
                            <Mic className="mr-2 h-4 w-4" /> Start Diagnosis
                        </Button>
                        <Button size="lg" variant="outline" className="flex-1">
                            <Wrench className="mr-2 h-4 w-4" /> Order Parts
                        </Button>
                    </div>
                </div>
            </div>

            {/* Details Tabs */}
            <Tabs defaultValue="specs" className="w-full">
                <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
                    <TabsTrigger value="specs">Specifications</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                    <TabsTrigger value="docs">Documents</TabsTrigger>
                </TabsList>

                <TabsContent value="specs" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Technical Specs</CardTitle>
                            <CardDescription>
                                Detailed configuration for this unit.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                    <div className="text-xs text-muted-foreground">Engine Power</div>
                                    <div className="font-semibold">145 kW (195 hp)</div>
                                </div>
                                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                    <div className="text-xs text-muted-foreground">Operating Weight</div>
                                    <div className="font-semibold">22,000 kg</div>
                                </div>
                                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                    <div className="text-xs text-muted-foreground">Bucket Capacity</div>
                                    <div className="font-semibold">1.2 m³</div>
                                </div>
                                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                    <div className="text-xs text-muted-foreground">Max Dig Depth</div>
                                    <div className="font-semibold">6,720 mm</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="history" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Service History</CardTitle>
                            <CardDescription>
                                Recent interventions and maintenance.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="border-l-2 border-slate-200 dark:border-slate-700 ml-2 space-y-6">
                                {/* Timeline Item 1 */}
                                <div className="relative pl-6">
                                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-green-500 border-2 border-white dark:border-slate-900" />
                                    <div className="font-semibold">Routine Maintenance (500h)</div>
                                    <div className="text-sm text-muted-foreground">Feb 01, 2024 • Completed</div>
                                    <p className="mt-1 text-sm">Oil change, filter replacement, general inspection.</p>
                                </div>
                                {/* Timeline Item 2 */}
                                <div className="relative pl-6">
                                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-blue-500 border-2 border-white dark:border-slate-900" />
                                    <div className="font-semibold">Hydraulic Check</div>
                                    <div className="text-sm text-muted-foreground">Jan 15, 2024 • Completed</div>
                                    <p className="mt-1 text-sm">Pressure test on main pump. No leaks detected.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="docs" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Documentation</CardTitle>
                            <CardDescription>Manuals and certifications.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <FileText className="h-8 w-8 text-blue-500" />
                                    <div>
                                        <div className="font-medium">Operator Manual v2.pdf</div>
                                        <div className="text-xs text-muted-foreground">2.4 MB • Updated Dec 2023</div>
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm">Download</Button>
                            </div>
                            <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <ShieldCheck className="h-8 w-8 text-green-500" />
                                    <div>
                                        <div className="font-medium">Safety Cert 2024.pdf</div>
                                        <div className="text-xs text-muted-foreground">500 KB • Valid until Dec 2024</div>
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm">Download</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
