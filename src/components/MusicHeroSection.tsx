import Link from "next/link";
import { Spotlight } from "./ui/Spotlight";
import { Button } from "./ui/moving-border";
import { BackgroundBeams } from "./ui/background-beams";

const Herosection = () => {
  console.log("herosection");
  return (
    <div className="h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-12 md:py-0">
      <BackgroundBeams />
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#A9B5DF" />

      <div className="relative z-10 w-full max-w-5xl px-4 text-center mx-auto flex flex-col items-center justify-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-wide bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400 uppercase">
          Master the Art of <span className="bg-gradient-to-b from-blue-400 to-blue-600 text-transparent bg-clip-text">Music</span>
        </h1>

        <p className="mt-6 font-normal text-base md:text-lg text-neutral-300 max-w-xl mx-auto leading-relaxed">
          Unlock the power of melody, harmony, and rhythm to express your unique musical voice. Dive deep into the techniques of composition and arrangement.
        </p>

        <div className="mt-8">
          <Link href="/courses">
            <Button
              borderRadius="1.75rem"
              className="bg-white dark:bg-black text-black dark:text-white border-neutral-600 dark:border-slate-900"
            >
              Explore Courses
            </Button>
            
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Herosection;
