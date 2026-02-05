"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger
} from "@/components/ui/dialog"
import { ShoppingCart, Send, Plus, Trash2, Mail } from "lucide-react"

export default function QuotesPage() {
    // Mock Cart
    const [cart, setCart] = useState([
        { id: 1, name: "Hydraulic Seal Kit (SK-992-A)", qty: 2, price: 45.00 },
        { id: 2, name: "Fuel Filter (FF-220)", qty: 4, price: 12.50 },
    ]);

    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    const generateEmail = (client: 'gmail' | 'outlook') => {
        const subject = `Urgent Order: Parts for Service #${Math.floor(Math.random() * 1000)}`;
        const body = `Hello,\n\nPlease process the following order immediately:\n\n${cart.map(item => `- ${item.name} x${item.qty}`).join('\n')}\n\nTotal Estimated: $${total.toFixed(2)}\n\nThank you,\nJim Davis\nEnviroJim Pro`;

        let url = "";
        if (client === 'gmail') {
            url = `https://mail.google.com/mail/?view=cm&fs=1&to=orders@supplier.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        } else {
            url = `mailto:orders@supplier.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }

        window.open(url, '_blank');
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Parts Order</h2>
                    <p className="text-muted-foreground">
                        Manage quotes and send orders directly to suppliers.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Cart Review */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Current Order</CardTitle>
                        <CardDescription>Review items before generating quote.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {cart.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                Cart is empty
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg bg-slate-50 dark:bg-slate-900/50">
                                        <div>
                                            <h4 className="font-semibold">{item.name}</h4>
                                            <div className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <Badge variant="outline" className="bg-white">x{item.qty}</Badge>
                                            <div className="font-bold w-20 text-right">${(item.price * item.qty).toFixed(2)}</div>
                                            <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="justify-between border-t bg-slate-50/50 p-6">
                        <Button variant="ghost">
                            <Plus className="mr-2 h-4 w-4" /> Add Custom Item
                        </Button>
                        <div className="text-xl font-bold">Total: ${total.toFixed(2)}</div>
                    </CardFooter>
                </Card>

                {/* Action Panel */}
                <div className="space-y-6">
                    <Card className="bg-blue-600 text-white border-none shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Send className="h-5 w-5" /> Quick Send
                            </CardTitle>
                            <CardDescription className="text-blue-100">
                                Generate and send order via email.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="secondary" className="w-full font-bold shadow-sm" size="lg">
                                        Process Order
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Send Order</DialogTitle>
                                        <DialogDescription>
                                            Choose your preferred email client to draft this order.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid grid-cols-2 gap-4 py-4">
                                        <Button
                                            variant="outline"
                                            className="h-24 flex flex-col gap-2 hover:bg-red-50 hover:border-red-200"
                                            onClick={() => generateEmail('gmail')}
                                        >
                                            <Mail className="h-8 w-8 text-red-500" />
                                            Gmail
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="h-24 flex flex-col gap-2 hover:bg-blue-50 hover:border-blue-200"
                                            onClick={() => generateEmail('outlook')}
                                        >
                                            <Mail className="h-8 w-8 text-blue-500" />
                                            Outlook / Default
                                        </Button>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Supplier Info</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm space-y-2 text-muted-foreground">
                            <p>Primary: <b className="text-foreground">Global Parts Inc.</b></p>
                            <p>Contact: orders@globalparts.com</p>
                            <p>Account #: ENV-8829</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
