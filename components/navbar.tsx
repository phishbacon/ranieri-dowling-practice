import * as React from "react";
import { ThemeToggle } from "./ui/theme-toggle";
import { Button } from "./ui/button";
import Link from "next/link";

export function Navbar() {
    return (
        <div className="flex justify-between mx-4 my-2">
            <h1 className="my-auto">Ranieri-Dowling Practice</h1>
            <div className="flex w-auto h-auto">
                <Button asChild className="my-auto">
                    <Link href="/">Home</Link>
                </Button>
                <div className="inline-block">
                    <ThemeToggle>
                    </ThemeToggle>
                </div>
            </div>
        </div>
    )
}