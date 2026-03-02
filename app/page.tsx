import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="py-24 px-4 md:py-32 w-full flex items-center justify-center">
          <Image 
            src="/kyozo-logo.svg" 
            alt="Kyozo Logo" 
            width={350} 
            height={350} 
            priority
          />
        </div>
      </main>
    </div>
  );
}
