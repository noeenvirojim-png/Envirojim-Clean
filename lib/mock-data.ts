export type MachineStatus = 'active' | 'maintenance' | 'offline';

export interface Machine {
    id: string;
    name: string;
    serialNumber: string;
    model: string;
    image: string;
    status: MachineStatus;
    location: string;
    lastService: string;
}

export const MOCKED_MACHINES: Machine[] = [
    {
        id: 'm1',
        name: 'Excavator Alpha',
        serialNumber: 'CAT-320D-8892',
        model: 'CAT 320D',
        image: 'https://placehold.co/600x400/png?text=CAT+320D',
        status: 'active',
        location: 'Site A - Quarry',
        lastService: '2024-01-15',
    },
    {
        id: 'm2',
        name: 'Bulldozer Beta',
        serialNumber: 'KOM-D65-1120',
        model: 'Komatsu D65',
        image: 'https://placehold.co/600x400/png?text=Komatsu+D65',
        status: 'maintenance',
        location: 'Site B - Roadwork',
        lastService: '2024-02-01',
    },
    {
        id: 'm3',
        name: 'Loader Gamma',
        serialNumber: 'VOL-L120-4451',
        model: 'Volvo L120H',
        image: 'https://placehold.co/600x400/png?text=Volvo+L120H',
        status: 'active',
        location: 'Site A - Quarry',
        lastService: '2023-12-20',
    },
    {
        id: 'm4',
        name: 'Crusher Delta',
        serialNumber: 'MET-LT106-9912',
        model: 'Metso LT106',
        image: 'https://placehold.co/600x400/png?text=Metso+LT106',
        status: 'offline',
        location: 'Headquarters',
        lastService: '2023-11-10',
    },
];
