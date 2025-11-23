
'use client'
import { useState } from "react";

export default function Flscrno({ onClose }: { onClose?: () => void }) {
    const [isOpen, setIsOpen] = useState(true);

    if (!isOpen) return null;
    console.log("Home page rendered");
    return (
        // <div className="bg-green h-screen">
        <div className=" absolute flscrn h-screen bg-white p-10 shadow-2xl rounded-lg z-50 top-0 left-0 right-0  ">
            <div className="flex justify-between ">
                <h1 className="text-4xl mt-5 font-bold text-[#0066FF]">Projects </h1>
                <p
                    className="close-button cursor-pointer text-2xl"
                    onClick={() => {
                        setIsOpen(false);
                        if (onClose) onClose();
                    }}
                >
                    ✖
                </p>
            </div>

            <div className="flex mt-20 gap-1 flex-wrap">
                <div className=" rounded-md w-100 m-4 p-4 
    transition-all duration-300 hover:-translate-y-2 
    shadow-[8px_8px_20px_rgba(0,0,0,0.15)] ">

                    <div className="flex text-2xl gap-3 font-medium">
                        <i className="text-[#0066FF] fas fa-code"></i>
                        <h1>Web Development</h1>
                    </div>

                    <ul className="mt-4 space-y-2">
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Frontend Development</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Backend Development</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Full Stack Projects</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">E-commerce Solutions</li>
                    </ul>
                </div>

                <div className=" rounded-md w-100 m-4 p-4 
    transition-all duration-300 hover:-translate-y-2 
    shadow-[8px_8px_20px_rgba(0,0,0,0.15)]">

                    <div className="flex text-2xl gap-3 font-medium">
                        <i className="text-[#0066FF] fas fa-code"></i>
                        <h1>Web Development</h1>
                    </div>

                    <ul className="mt-4 space-y-2">
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Frontend Development</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Backend Development</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Full Stack Projects</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">E-commerce Solutions</li>
                    </ul>
                </div>

                <div className=" rounded-md w-100 m-4 p-4 
    transition-all duration-300 hover:-translate-y-2 
    shadow-[8px_8px_20px_rgba(0,0,0,0.15)]">

                    <div className="flex text-2xl gap-3 font-medium">
                        <i className="text-[#0066FF] fas fa-code"></i>
                        <h1>Web Development</h1>
                    </div>

                    <ul className="mt-4 space-y-2">
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Frontend Development</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Backend Development</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">Full Stack Projects</li>
                        <li className="hover:bg-[#0066FF] hover:text-white p-2 rounded-md transition-all duration-300 hover:-translate-y-2">E-commerce Solutions</li>
                    </ul>
                </div>

            </div>

        </div>
// </div>
    );
}
