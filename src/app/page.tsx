import Image from "next/image";
// import Fullscreenmenu from "../../componets/fullscreenmenu";
export default function Home() {
  console.log("Home page rendered");
  return (
    <main >
      {/* main className="flex min-h-screen flex-col items-center justify-between p-24" */}
      <h1 className="text-4xl font-bold">Welcome to the Home Page</h1>
      <Image
        src="https://lh3.googleusercontent.com/pw/AP1GczOGutgra7QDYHKh6So_zvBBe7oZ17qLabQT68A4JGpN06fQ__3F47qiBBh_RmU0EhmAOdp-K9j9li5ARd97yh1UvICqt45ATlYcuoskceWPfymdTyq28YN9eK7958crO3UfRDHQE7GktH1d0r0VPzs=w575-h429-s-no-gm?authuser=0"
        alt="Logo"
        width={200}
        height={200}
      />
      {/* <Fullscreenmenu/> */}
    </main>
  );
}
