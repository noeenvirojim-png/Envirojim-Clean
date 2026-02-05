import { MOCKED_MACHINES } from "@/lib/mock-data";
import { MachineCard } from "@/components/machines/machine-card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function MachinesPage() {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Fleet Inventory</h2>
                    <p className="text-muted-foreground">
                        Manage your heavy machinery and equipment.
                    </p>
                </div>
                <Button size="lg" className="shadow-lg shadow-blue-500/20">
                    <Plus className="mr-2 h-4 w-4" /> Add Machine
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {MOCKED_MACHINES.map((machine) => (
                    <MachineCard key={machine.id} machine={machine} />
                ))}
            </div>
        </div>
    );
}
