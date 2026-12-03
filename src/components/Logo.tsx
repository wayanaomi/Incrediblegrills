import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex shrink-0 items-center ${className}`}>
      <Image
        src="/images/incrediblegrills-logo.png"
        alt="Incrediblegrills — The Taste Is The Difference"
        width={456}
        height={446}
        priority
        className="h-[4.5rem] w-auto object-contain sm:h-24"
      />
    </div>
  );
}
