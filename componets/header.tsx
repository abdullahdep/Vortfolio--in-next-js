'use client'
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Flscrno from "../componets/fullscreenmenu";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [showFlscrn, setShowFlscrn] = useState(false);

  console.log("Home page rendered");
  return (
   <>
    <header className="ml-3 mr-3 flex  rounded-full p-4 mb-4 sticky top-0 bg-white shadow-2xl flex items-center z-100 ">
<Link href="/" className="flex justify-center text-[#0066FF]  hover:scale-135 transition-transform duration-300 " > <Image  src="https://lh3.googleusercontent.com/pw/AP1GczOGutgra7QDYHKh6So_zvBBe7oZ17qLabQT68A4JGpN06fQ__3F47qiBBh_RmU0EhmAOdp-K9j9li5ARd97yh1UvICqt45ATlYcuoskceWPfymdTyq28YN9eK7958crO3UfRDHQE7GktH1d0r0VPzs=w575-h429-s-no-gm?authuser=0" alt="Logo" width={35} height={35} /> <h1 className="font-bold mt-1 mb-1">Vortfolio</h1> </Link>
   

<nav className="ml-10 flex-1 flex min-md:justify-start max-md:justify-end items-center space-x-6">
        <ul className="absolue hidden font-medium md:flex space-x-3 text-gray-700 font-medium">
          <li><Link href="/"><i className="transition-all duration-70 hover:-translate-y-2 fas fa-home me-1"></i> Home</Link></li>
          <li><Link href="/about"><i className="transition-all duration-70 hover:-translate-y-2 fas fa-info-circle me-1"></i>About</Link></li>
          <li><Link href="/portfolio/Abdullah"><i className="transition-all duration-70 hover:-translate-y-2 fas fa-briefcase me-1"></i>Portfolio</Link></li>

          <li><Link href="/"><i className="transition-all duration-70 hover:-translate-y-2 fas fa-cogs me-1"></i>Services<i className="fa fa-angle-down icon-in-menu"></i></Link></li>
          <li><Link href="/"><i className="transition-all duration-70 hover:-translate-y-2 fab fa-youtube me-1"></i>YouTube</Link></li>
          <li><Link href="/"><i className="transition-all duration-70 hover:-translate-y-2 fas fa-envelope me-1"></i>Contact</Link></li>
          <li>
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowFlscrn(true);
              }}
              className="flex items-center gap-1 text-gray-700 font-medium"
            >
              <i className="transition-all duration-300 hover:-translate-y-2 fas fa-link me-1"></i>
              Projects<i className="fa fa-angle-down icon-in-menu"></i>
            </button>
          </li>

        </ul>

   


 <div className="relative w-full max-w-sm mx-auto rounded-4xl max-md:mr-3 scale-85">
      <input
        type="text"
        placeholder="Search..."
        className="w-full  py-2 pl-4 pr-10 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
      <button className="transition-all duration-70 hover:-translate-y-2 absolute right-3 top-1/2 scale-110 transform -translate-y-1/2 p-2 rounded-full bg-blue-500 text-white hover:scale-110">
        <i className="fas fa-search"></i>
      </button>
    </div>
    
    
       <div className="flex space-x-5 scale-90" >
   <i className="text-[#0066FF] scale-135 hover:scale-140 fas fa-bell"></i>
   <i className="text-[#0066FF] scale-135 hover:scale-140  fas fa-user-circle"></i>
   </div>


     <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "|||" : "☰"}
        </button>

      {open && (
        <div className="absolute md:hidden  mr-[-30] top-16  w-screen  h-screen">
          <ul className=" flex flex-col p-4 mt-3 mx-10   bg-white h-[400px] overflow-scroll shadow-lg shadow-[#0066FF] ">
          <div className="text-gray-700 font-medium space-y-4 h-full shadow-lg  p-1 ">
            <li className="hover:bg-[#0066FF] hover:text-white hover:px-5 hover:w-fit hover:ml-5 hover:scale-120 hover:rounded-sm mx-5 m-b-2 border-b border-grey-300  mt-8"><Link href="/"  onClick={() => setOpen(false)}><i className="fas fa-home me-1"></i> Home</Link></li>
            <li className="hover:bg-[#0066FF] hover:text-white hover:px-5 hover:w-fit hover:ml-5 hover:scale-120 hover:rounded-sm mx-5 m-b-2 border-b border-grey-300 "><Link href="/about"  onClick={() => setOpen(false)}><i className="fas fa-info-circle me-1"></i> About</Link></li>
            <li className="hover:bg-[#0066FF] hover:text-white hover:px-5 hover:w-fit hover:ml-5 hover:scale-120 hover:rounded-sm mx-5 m-b-2 border-b border-grey-300 "><Link href="/portfolio/Abdullah"  onClick={() => setOpen(false)}><i className="fas fa-briefcase me-1"></i> Portfolio</Link></li>
            <li className="hover:bg-[#0066FF] hover:text-white hover:px-5 hover:w-fit hover:ml-5 hover:scale-120 hover:rounded-sm mx-5 m-b-2 border-b border-grey-300 "><Link href="/"  onClick={() => setOpen(false)}><i className="fas fa-cogs me-1"></i> Services  <i className="fa fa-angle-down icon-in-menu"></i></Link></li>
                       <li className="hover:bg-[#0066FF] hover:text-white hover:px-5 hover:w-fit hover:ml-5 hover:scale-120 hover:rounded-sm mx-5 m-b-2 border-b border-grey-300 "><Link href="/"  onClick={() => setOpen(false)}><i className="fab fa-youtube me-1"></i> YouTube</Link></li>

            <li className="hover:bg-[#0066FF] hover:text-white hover:px-5 hover:w-fit hover:ml-5 hover:scale-120 hover:rounded-sm mx-5 m-b-2 border-b border-grey-300 "><Link href="/contact"  onClick={() => setOpen(false)}><i className="fas fa-envelope me-1"></i> Contact</Link></li>

            <li className="hover:bg-[#0066FF] hover:text-white hover:px-5 hover:w-fit hover:ml-5 hover:scale-120 hover:rounded-sm mx-5 m-b-2 border-b border-grey-300 "><Link href="/"  onClick={() => setOpen(false)}><i className=" fas fa-link me-1"></i>
              Projects<i className="fa fa-angle-down icon-in-menu"></i></Link></li>



        </div>
          </ul>
                </div>

      )}
   

      </nav>

    </header>
    {showFlscrn && <Flscrno onClose={() => setShowFlscrn(false)} />}
   </>
  );
}
