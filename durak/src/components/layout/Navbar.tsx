import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function Navbar() {
    return (
        <div className="flex justify-between items-center border-gray-100 bg-muted shadow-md rounded-lg">
            <h2 className="p-3"><Label className="text-3xl p-3">Durak</Label></h2>
            <div className="flex gap-4 p-3">
                <Button variant={"secondary"}>Login</Button>
                <Button>Register</Button>
            </div>
        </div>
    )
}