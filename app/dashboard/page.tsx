"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Scan, Mic, PlusCircle, ArrowRight, Activity } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard</h2>
                    <p className="text-muted-foreground mt-1">
                        Overview of your industrial operations.
                    </p>
                </div>
                <div className="flex space-x-2">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> New Request
                    </Button>
                </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="glass-panel hover:border-blue-500 transition-colors cursor-pointer group">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New Diagnosis</CardTitle>
                        <Mic className="h-4 w-4 text-blue-500 group-hover:scale-110 transition-transform" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Voice AI</div>
                        <p className="text-xs text-muted-foreground">Start listening...</p>
                    </CardContent>
                </Card>

                <Card className="glass-panel hover:border-purple-500 transition-colors cursor-pointer group">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Machine Scan</CardTitle>
                        <Scan className="h-4 w-4 text-purple-500 group-hover:scale-110 transition-transform" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Identify</div>
                        <p className="text-xs text-muted-foreground">Camera ready</p>
                    </CardContent>
                </Card>

                <Card className="glass-panel">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
                        <Activity className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">+2 since yesterday</p>
                    </CardContent>
                </Card>

                <Card className="glass-panel">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Alerts</CardTitle>
                        <Activity className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3</div>
                        <p className="text-xs text-muted-foreground">Action required</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity / Content */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 glass-panel">
                    <CardHeader>
                        <CardTitle>Recent Machines</CardTitle>
                        <CardDescription>
                            Equipment interacted with recently.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                            <Scan className="h-5 w-5 text-slate-500" />
                                        </div>
                                        <div>
                                            <p className="font-medium">CAT Excavator 320D</p>
                                            <p className="text-sm text-muted-foreground">Serial: HK2930-22</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">View</Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3 glass-panel">
                    <CardHeader>
                        <CardTitle>Quick Links</CardTitle>
                        <CardDescription>
                            Common tools & resources.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Link href="/dashboard/machines" className="flex items-center justify-between p-3 rounded-md bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <span className="font-medium text-sm">Browse Inventory</span>
                            <ArrowRight className="h-4 w-4 text-slate-400" />
                        </Link>
                        <Link href="/dashboard/quotes" className="flex items-center justify-between p-3 rounded-md bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <span className="font-medium text-sm">Order Parts</span>
                            <ArrowRight className="h-4 w-4 text-slate-400" />
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
