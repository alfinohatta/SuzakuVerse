import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const partners = [
  { name: "Avalanche Foundation", logo: "🔺" },
  { name: "Chainlink", logo: "🔗" },
  { name: "Figment", logo: "🧩" },
  { name: "CertiK", logo: "🛡️" },
  { name: "The Graph", logo: "📊" },
  { name: "Benqi", logo: "🥝" },
]

export function PartnersSection() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Trusted By The Industry's Best</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are proud to collaborate with leading projects, infrastructure providers, and security firms in the Web3 space to build a more secure and interconnected decentralized future. Our partners are integral to our success.
            </p>
          </div>
        </div>
        <div className="py-12">
          <TooltipProvider>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
              {partners.map((partner, index) => (
                <div key={partner.name} className="flex justify-center group">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="text-6xl grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer group-hover:scale-125 group-hover:drop-shadow-[0_0_25px_hsl(var(--primary))]">
                        {partner.logo}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent className="bg-background/80 backdrop-blur-sm border-primary">
                      <p>{partner.name}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              ))}
            </div>
          </TooltipProvider>
        </div>
      </div>
    </section>
  );
}
