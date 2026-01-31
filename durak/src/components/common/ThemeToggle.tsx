"use client"

import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ToggleTheme() {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    const isDark = resolvedTheme === "dark";
    
    return (
        <Button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            variant={"secondary"}
            size="icon"
            aria-label="Toggle theme"
        >
            {isDark ? <Moon/> : <Sun/>}
        </Button>
    )
    
}