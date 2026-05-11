import Image from "next/image";
import logo from "../assets/ambiaapplegray.webp";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center bg-black font-sans sm:items-start">
      <main className="flex w-full flex-col items-center justify-between px-16 py-20 sm:items-start">
        <Image src={logo} width = {182} height={129} alt="logo"/>
          <h1 className="mx-auto max-w-full text-center text-[2.5rem] lg:text-[5rem] text-black dark:text-zinc-50">
            Welcome to Ambia Systems
          </h1>
          <p className="mx-auto mt-[2rem] max-w-full text-center text-medium text-[2rem] lg:text-[3.5rem] bg-gradient-to-r from-[#3B1ECC] via-[#7D63FF] to-[#8BC2ED] bg-clip-text text-transparent">
            Frontend Assignment
          </p>
        <div className="mx-auto flex flex-col mt-[3rem] text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-black transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/assignment"
            target="_blank"
            rel="noopener noreferrer"
          >
            Assignment
          </a>
        </div>
      </main>
    </div>
  );
}
