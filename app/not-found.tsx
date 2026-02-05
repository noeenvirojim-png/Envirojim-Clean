import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FileQuestion } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="flex h-screen flex-col items-center justify-center space-y-4 bg-slate-50 text-center dark:bg-slate-950">
            <div className="rounded-full bg-slate-100 p-6 dark:bg-slate-900">
                <FileQuestion className="h-12 w-12 text-blue-500" />
            </div>
            <h2 className="text-3xl font-bold">Page Not Found</h2>
            <p className="text-muted-foreground max-w-md">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Button asChild className="mt-8">
                <Link href="/dashboard">Return to Dashboard</Link>
            </Button>
        </div>
    )
}
