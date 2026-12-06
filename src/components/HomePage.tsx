import { Spotlight } from "@/components/ui/Spotlight";
import HomeWrapper from "@/components/HomeWrapper";
import { Reveal } from "@/components/ScrollFX";
import { ArrowUpRight, Github } from "lucide-react";

export default function HomePage() {
  return (
    <HomeWrapper>
      <div className="min-h-screen flex items-center justify-center text-white px-6">
        <Spotlight />
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto gap-5">
          <Reveal y={40} className="w-full flex justify-center">
            <h1 className="text-5xl font-bold lg:text-[5rem] leading-[1.08] tracking-tight">
              Hi, I&apos;m nttare.
              <br />a software engineer.
            </h1>
          </Reveal>
          <Reveal delay={0.18} y={28} className="w-full flex justify-center">
            <p className="text-base lg:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed">
              Software engineer in Rwanda building for the web — 46 public
              repos, 15 live apps on Vercel, mostly TypeScript, everything
              built with intention.
            </p>
          </Reveal>
          <Reveal delay={0.32} y={24} className="pt-3 flex justify-center">
            <a
              href="https://github.com/nttare0"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 animate-shimmer items-center justify-center gap-2 rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-slate-200 transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              <Github className="w-5 h-5" />
              View my GitHub
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </HomeWrapper>
  );
}
