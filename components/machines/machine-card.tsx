import { Machine } from "@/lib/mock-data";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface MachineCardProps {
    machine: Machine;
}

export function MachineCard({ machine }: MachineCardProps) {
    const statusColor = {
        active: "success",
        maintenance: "warning",
        offline: "destructive",
    } as const;

    return (
        <Card className="overflow-hidden group hover:shadow-lg transition-all border-slate-200 dark:border-slate-800">
            <div className="relative h-48 w-full bg-slate-100">
                <Image
                    src={machine.image}
                    alt={machine.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2">
                    <Badge variant={statusColor[machine.status]}>{machine.status.toUpperCase()}</Badge>
                </div>
            </div>

            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg">{machine.name}</h3>
                        <p className="text-sm text-muted-foreground">{machine.model} • {machine.serialNumber}</p>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-2 pb-2">
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                    <MapPin className="mr-2 h-4 w-4" />
                    {machine.location}
                </div>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                    <Calendar className="mr-2 h-4 w-4" />
                    Last Service: {machine.lastService}
                </div>
            </CardContent>

            <CardFooter className="pt-4 border-t bg-slate-50/50 dark:bg-slate-900/50">
                <Button className="w-full group-hover:bg-blue-600" asChild>
                    <Link href={`/dashboard/machines/${machine.id}`}>
                        Manage Machine <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
