import Header from "@/components/Header";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div>
        <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-blue-50 via-white to-blue-50">
          <h1 className="text-6xl font-extrabold text-gray-800 mb-6 drop-shadow-lg">
            Hi, I'm Nur Ahmed Riaz
          </h1>
          <p className="text-gray-700 max-w-2xl mb-8 text-lg sm:text-xl leading-relaxed">
            Hey ki obostha, halka patla kicu banailm. asha kori valo lagbe...
          </p>
          <a
            href="/contact"
            className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition transform hover:-translate-y-1 shadow-lg font-semibold text-lg"
          >
            Hire Me
          </a>
        </main>
      </div>
    </div>
  );
}
