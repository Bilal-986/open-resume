import Link from "next/link";
import { FlexboxSpacer } from "components/FlexboxSpacer";
import { AutoTypingResume } from "home/AutoTypingResume";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden lg:flex lg:h-[825px] lg:justify-center">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[rgba(93,82,217,0.08)] via-transparent to-transparent" />
      <div className="absolute -top-24 -left-24 -z-10 h-72 w-72 rounded-full bg-primary opacity-20 blur-[72px]" />
      <FlexboxSpacer maxWidth={75} minWidth={0} className="hidden lg:block" />
      <div className="mx-auto max-w-xl pt-8 text-center lg:mx-0 lg:grow lg:pt-32 lg:text-left">
        <h1 className="text-primary pb-2 text-4xl font-bold lg:text-5xl">
          Create a professional
          <br />
          resume easily
        </h1>
        <p className="mt-3 text-lg text-gray-700 lg:mt-5 lg:text-xl">
          With this free, open-source, and powerful resume builder
        </p>
        <div className="mt-6 flex items-center justify-center gap-3 lg:mt-14 lg:justify-start">
          <Link href="/resume-import" className="btn-primary">
            Create Resume <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="ml-0 mt-3 text-sm text-gray-600 lg:ml-6">No sign up required</p>
      </div>
      <FlexboxSpacer maxWidth={100} minWidth={50} className="hidden lg:block" />
      <div className="mt-6 flex justify-center lg:mt-4 lg:block lg:grow">
        <div className="glass rounded-2xl p-2">
          <AutoTypingResume />
        </div>
      </div>
    </section>
  );
};
