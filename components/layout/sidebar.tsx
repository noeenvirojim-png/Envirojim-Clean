"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    LayoutDashboard,
    Server,
    Mic,
    ShoppingCart,
    Settings,
    LogOut,
    UserCircle
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> { }

export function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname()

    const routes = [
        {
            label: "Dashboard",
            icon: LayoutDashboard,
            href: "/dashboard",
            active: pathname === "/dashboard",
        },
        {
            label: "Machines Inventory",
            icon: Server,
            href: "/dashboard/machines",
            active: pathname?.startsWith("/dashboard/machines"),
        },
        {
            label: "AI Diagnosis",
            icon: Mic,
            href: "/dashboard/diagnosis",
            active: pathname?.startsWith("/dashboard/diagnosis"),
            premium: true,
        },
        {
            label: "Parts & Orders",
            icon: ShoppingCart,
            href: "/dashboard/quotes",
            active: pathname?.startsWith("/dashboard/quotes"),
        },
        {
            label: "Settings",
            icon: Settings,
            href: "/dashboard/settings",
            active: pathname === "/dashboard/settings",
        },
    ]

    return (
        <div className={cn("pb-12 h-screen border-r bg-slate-50/50 dark:bg-slate-950/50", className)}>
            <div className="space-y-4 py-4 h-full flex flex-col">
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        EnviroJim <span className="text-blue-600">Pro</span>
                    </h2>
                    <p className="px-4 text-xs text-muted-foreground">Industrial Solutions v3.0</p>
                </div>
                <Separator className="mx-4 w-auto" />

                <ScrollArea className="flex-1 px-3">
                    <div className="space-y-1">
                        {routes.map((route) => (
                            <Button
                                key={route.href}
                                variant={route.active ? "secondary" : "ghost"}
                                className={cn(
                                    "w-full justify-start gap-2 mb-1",
                                    route.active && "font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50"
                                )}
                                asChild
                            >
                                <Link href={route.href}>
                                    <route.icon className={cn("h-4 w-4", route.premium && "text-purple-500")} />
                                    {route.label}
                                </Link>
                            </Button>
                        ))}
                    </div>
                </ScrollArea>

                <div className="mt-auto p-4">
                    <div className="flex items-center gap-4 rounded-lg border bg-white p-4 shadow-sm dark:bg-slate-900">
                        <Avatar className="h-10 w-10 border-2 border-white dark:border-slate-800">
                            <AvatarImage src="/avatars/01.png" alt="@shadcn" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className="truncate text-sm font-medium">Jim Davis</p>
                            <p className="truncate text-xs text-muted-foreground">
                                jim@envirojim.com
                            </p>
                        </div>
                        <Link href="/login">
                            <LogOut className="h-4 w-4 text-muted-foreground hover:text-red-500 cursor-pointer transition-colors" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
