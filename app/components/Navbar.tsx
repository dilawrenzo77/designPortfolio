"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { WiDayLightWind } from "react-icons/wi";
import { MdOutlineNightlightRound } from "react-icons/md";


export default function Navbar() {
    const [isDark, setIsDark] = useState(false); 


    return <>
        <nav className="bg-black/50 flex items-center justify-between w-full px-4 py-1">
            <div className="flex items-center justify-center gap-4">
                <p className="text-sm">Stacks</p>
                <p className="text-sm">Projects</p>
                <p className="text-sm">About</p>
            </div>
            <div className="flex items-center justify-center gap-4">
                <Button variant="outline" size='sm'>Contact</Button>
	
	            <button className="bg-white px-1 py-0.5 rounded-full transition-all duration-300" 
                    onClick={() => {
                        setIsDark(!isDark);
                        document.documentElement.classList.toggle("isDark");
                    }}
                >
                    {(isDark) ? <WiDayLightWind size={15} className="text-black bg-amber500"/> : <MdOutlineNightlightRound size={15} className="text-black"/>}
                </button>
            </div>
        </nav>
    </>
};
