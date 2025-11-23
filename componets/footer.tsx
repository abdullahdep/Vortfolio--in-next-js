import Link from "next/link";

export default function Footer() {
  return (
    <main>
      <div className="flex gap-14 m-7">

        {/* About Us */}
        <div className="" >
          <h1 className="text-2xl text-[#0066FF] font-bold ">About Us</h1>
          <p className="gap-1">Professional portfolio showcasing our best work in <br/>web development, design, and digital solutions.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h1 className="text-2xl text-[#0066FF] font-bold w-70">Quick Links</h1>
          <ul className="mt-3 gap-5">
            <li className="text-[#393a3b] hover:border rounded-md hover:text-[#0066FF] w-full p-1"><Link href="/" className="">Home</Link></li>
            <li className="text-[#393a3b] hover:border rounded-md hover:text-[#0066FF] w-full p-1"><Link href="/" className="">Project</Link></li>
            <li className="text-[#393a3b] hover:border rounded-md hover:text-[#0066FF] w-full p-1"><Link href="/" className="">Services</Link></li>
            <li className="text-[#393a3b] hover:border rounded-md hover:text-[#0066FF] w-full p-1"><Link href="/" className="">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h1 className="text-2xl text-[#0066FF] font-bold">Contact</h1>
          <ul className="mt-3 gap-5 ml-1">
            <li className="text-[#393a3b] hover:border rounded-md hover:text-[#0066FF] w-full p-1"><Link href="mailto:abdullah8j03@gmail.com" target="_blank" className="">abdullah8j03@gmail.com</Link></li>
            <li className="text-[#393a3b] hover:border rounded-md hover:text-[#0066FF] w-full p-1"><Link href="tel:+923258262310" target="_blank" className="">03258262310</Link></li>
            <li className="text-[#393a3b] hover:border rounded-md hover:text-[#0066FF] w-full p-1"><Link href="https://maps.app.goo.gl/zyxTxyap4NbHiZJHA" target="_blank" className=""> Lahore,Pakistan</Link></li>
          </ul>
        </div>

        {/* Footer bottom */}
        

      </div>

<p class="text-center">© 2023 Portfolio Site. All rights reserved.</p>

    </main>
  );
}
