import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Scaling, ShieldCheck, Network } from "lucide-react";

export function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
        <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A Suite of Advanced Security Solutions</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Suzaku provides a comprehensive toolkit for developers, operators, and stakers to build and participate in a more secure and interconnected Avalanche ecosystem. Our services are designed to be composable and modular, allowing you to leverage the pieces you need to innovate.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-1 md:grid-cols-3">
          <Card className="group relative text-center transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transform-gpu bg-card/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardHeader className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/30 shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                <Scaling className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Dual (Re)staking Framework</CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-muted-foreground">Our core service enables Avalanche Layer-1s to bootstrap their security by leveraging our innovative dual-collateral staking model. Enhance validator security and decentralization from day one without fragmenting liquidity.</p>
            </CardContent>
          </Card>
          <Card className="group relative text-center transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transform-gpu bg-card/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardHeader className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/30 shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                <ShieldCheck className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Shared Cryptoeconomic Security</CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-muted-foreground">Benefit from a robust security model backed by the L1's native token and a diversified portfolio of blue-chip assets, creating a powerful shared security zone for the entire ecosystem. This dramatically raises the cost of attack.</p>
            </CardContent>
          </Card>
          <Card className="group relative text-center transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transform-gpu bg-card/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardHeader className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/30 shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                <Network className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Suzaku Relayer Network (RN)</CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-muted-foreground">Utilize SuzakuRN for secure, trust-minimized, and censorship-resistant messaging across all Avalanche chains, enabling powerful cross-chain dApps, shared liquidity, and complex state synchronization.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
