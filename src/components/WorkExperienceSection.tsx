import { TracingBeam } from "@/components/ui/tracing-beam";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { workData } from "@/data";
import { WorkExperience } from "@/types";
import { Reveal } from "@/components/ScrollFX";

export default function WorkExperienceSection() {
  const work: WorkExperience[] = workData;
  return (
    <TracingBeam
      className="h-auto max-w-[90%] bg-dark-black pl-8 py-10 lg:p-10 rounded-xl lg:max-w-5xl text-white"
    >
      <div className="flex flex-col gap-10">
        <header className="text-2xl lg:text-4xl font-bold">Worked As,</header>
        {work.map((w, index) => {
          return (
            <Reveal key={index} delay={0.1 * index} y={40}>
              <div className="justify-between lg:justify-normal flex gap-4 w-full lg:gap-6 lg:min-w-96 items-start">
                <div className="shrink-0 rounded-xl overflow-hidden bg-white p-1.5 w-14 h-14 lg:w-16 lg:h-16 flex items-center justify-center shadow-sm border border-white/10">
                  <Image
                    alt={w.company}
                    className="w-full h-full object-contain"
                    src={w.logo}
                    width={64}
                    height={64}
                  />
                </div>
                <div className="flex flex-col gap-5 flex-1">
                  <div className="flex flex-col gap-0.5">
                    <p className="font-medium text-[0.95rem] lg:text-[1.3rem]">
                      {w.post}, {w.company}
                    </p>
                    <Link
                      className="font-medium inline-flex items-center w-fit"
                      href={w.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="text-gray-400 text-[0.85rem] lg:text-[1.1rem]">
                        {w.company}
                      </span>
                      <ArrowUpRight className="text-orange-300 w-5 h-5 ml-1" />
                    </Link>
                  </div>
                  <div className="flex flex-col gap-4 text-sm lg:text-base text-neutral-300 w-full">
                    {w.responsabilites.map((resp, i) => {
                      return (
                        <div className="flex items-start gap-2 max-w-full" key={i}>
                          <ChevronRight className="w-5 h-5 shrink-0 mt-0.5 text-orange-300" />
                          <p className="max-w-full leading-relaxed">{resp}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </TracingBeam>
  );
}
