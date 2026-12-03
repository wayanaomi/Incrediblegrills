import Image from "next/image";
export function Logo({className=""}:{className?:string}){return <div className={`flex items-center shrink-0 ${className}`}><Image src="/images/incrediblegrills-logo.png" alt="Incrediblegrills — The Taste Is The Difference" width={456} height={446} priority className="h-16 w-auto object-contain sm:h-20" /></div>}
