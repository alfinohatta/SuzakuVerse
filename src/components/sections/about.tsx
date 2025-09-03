import { Card, CardContent } from "@/components/ui/card";
import { Users, BarChart, Shield, Globe } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Pioneering the Future of Decentralized Security</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Suzaku Network is at the forefront of cryptoeconomic security, building a resilient and decentralized foundation for Avalanche-based blockchains. Our innovative (re)staking framework empowers Layer-1s to scale their validator sets with unparalleled security, fostering a robust ecosystem where trust is programmable and universally accessible. We're not merely adding a layer; we're architecting a new paradigm for distributed consensus and security.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <ul className="grid gap-6">
              <li>
                <div className="grid gap-2 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.05),_0_1px_3px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_30px_hsl(var(--primary)/0.2),_0_4px_10px_hsl(var(--primary)/0.1)]">
                  <div className="flex items-center gap-3">
                    <Shield className="h-8 w-8 text-primary" />
                    <h3 className="text-xl font-bold font-headline">Dual-Staking Model</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Our unique model transcends traditional staking by requiring both native tokens and a basket of blue-chip assets. This multi-layered approach creates a formidable economic barrier against attackers, making the network exponentially more resilient to market volatility and single-asset failures.
                  </p>
                </div>
              </li>
              <li>
                <div className="grid gap-2 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.05),_0_1px_3px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_30px_hsl(var(--primary)/0.2),_0_4px_10px_hsl(var(--primary)/0.1)]">
                  <div className="flex items-center gap-3">
                    <Users className="h-8 w-8 text-primary" />
                    <h3 className="text-xl font-bold font-headline">Thriving Marketplace</h3>
                  </div>
                  <p className="text-muted-foreground">
                    We cultivate a vibrant, transparent, and efficient marketplace connecting stakers, node operators, and curators. Our platform provides sophisticated tools and data analytics, enabling informed decision-making and fostering healthy competition that drives network growth and long-term stability.
                  </p>
                </div>
              </li>
              <li>
                <div className="grid gap-2 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.05),_0_1px_3px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_30px_hsl(var(--primary)/0.2),_0_4px_10px_hsl(var(--primary)/0.1)]">
                  <div className="flex items-center gap-3">
                    <Globe className="h-8 w-8 text-primary" />
                    <h3 className="text-xl font-bold font-headline">Censorship-Resistant Messaging</h3>
                  </div>
                  <p className="text-muted-foreground">
                    The Suzaku Relayer Network (SuzakuRN) serves as the communication backbone, facilitating secure, auditable, and uncensorable messaging across all Avalanche chains. This unlocks a new frontier of powerful cross-chain applications and workflows previously thought impossible.
                  </p>
                </div>
              </li>
               <li>
                <div className="grid gap-2 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.05),_0_1px_3px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_30px_hsl(var(--primary)/0.2),_0_4px_10px_hsl(var(--primary)/0.1)]">
                   <div className="flex items-center gap-3">
                    <BarChart className="h-8 w-8 text-primary" />
                    <h3 className="text-xl font-bold font-headline">AI-Powered Curation</h3>
                   </div>
                  <p className="text-muted-foreground">
                    Our platform integrates sophisticated AI-driven analytics to assist stakers in identifying high-performing and reliable node operators. This intelligent curation layer simplifies participation, mitigates risk, and maximizes returns while enhancing overall network health and performance.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="w-full h-96 rounded-lg flex items-center justify-center relative overflow-hidden group" style={{ transformStyle: 'preserve-3d' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 -z-10" />
            <div 
              className="relative w-full h-full bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-105" 
              style={{ transform: 'rotateY(25deg) rotateX(10deg) scale(0.9)' }}
            >
              <div className="absolute inset-0 bg-black/20" />
                <div className="text-center p-8">
                  <Globe className="w-24 h-24 text-primary/70 mx-auto drop-shadow-[0_0_15px_hsl(var(--primary))] transition-all duration-500 group-hover:drop-shadow-[0_0_30px_hsl(var(--primary))]" />
                  <h4 className="text-2xl font-headline mt-4">Globally Secured</h4>
                  <p className="text-muted-foreground mt-2">Connecting validator networks with unparalleled cryptoeconomic strength.</p>
                </div>
            </div>
            <div className="absolute top-10 left-10 w-24 h-24 bg-accent/30 rounded-full blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:bg-accent/40" />
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/30 rounded-full blur-3xl transition-all duration-500 group-hover:scale-125 group-hover:bg-primary/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
