import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutDashboard, Users, GitBranch } from "lucide-react";

export function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Explore the Core Ecosystem</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Dive into the core applications and innovations that make the Suzaku Network a leader in decentralized security and interoperability. These are the powerful tools that empower our vibrant community.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-8">
            <Card className="group relative overflow-hidden rounded-xl border border-border/20 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 hover:border-primary">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardHeader className="relative flex-row items-center gap-4 p-6">
                    <div className="p-3 rounded-full bg-primary/20 text-primary border border-primary/30 shadow-inner shadow-primary/10">
                        <LayoutDashboard className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline text-xl">Staking Dashboard</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 relative">
                   <CardDescription>A comprehensive, real-time view of network statistics, validator performance, and staking rewards. Our dashboard gives participants the sophisticated data they need to make informed decisions and manage their assets with unwavering confidence.</CardDescription>
                </CardContent>
            </Card>
            <Card className="group relative overflow-hidden rounded-xl border border-border/20 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 hover:border-primary">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                 <CardHeader className="relative flex-row items-center gap-4 p-6">
                    <div className="p-3 rounded-full bg-primary/20 text-primary border border-primary/30 shadow-inner shadow-primary/10">
                        <Users className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline text-xl">Curator Marketplace</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 relative">
                    <CardDescription>Discover and delegate to expert curators who manage validator portfolios. This innovative marketplace fosters healthy competition and transparency, improving network health and simplifying the staking process for everyone.</CardDescription>
                </CardContent>
            </Card>
            <Card className="group relative overflow-hidden rounded-xl border border-border/20 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 hover:border-primary">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardHeader className="relative flex-row items-center gap-4 p-6">
                    <div className="p-3 rounded-full bg-primary/20 text-primary border border-primary/30 shadow-inner shadow-primary/10">
                        <GitBranch className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline text-xl">Cross-Chain Bridge</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 relative">
                    <CardDescription>Powered by the SuzakuRN, our bridge enables seamless and highly secure asset transfers between Avalanche subnets and other major blockchains, all built on a foundation of trustless, verifiable communication.</CardDescription>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
