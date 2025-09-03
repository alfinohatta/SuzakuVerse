import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function HomeSection() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-aurora-2">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-2">
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                The Future of Shared Security.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Suzaku introduces a revolutionary dual-staking framework, bringing unparalleled cryptoeconomic security and true decentralization to the entire Avalanche ecosystem. Secure your digital assets with the next generation of trust.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg" className="shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-shadow">
                <Link href="#services">
                  Explore Our Services
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="shadow-sm hover:shadow-md transition-shadow bg-background/50 hover:bg-background">
                <Link href="https://docs.suzaku.network" target="_blank">
                  Read the Whitepaper
                </Link>
              </Button>
            </div>
          </div>
          <div className="w-full max-w-md mx-auto aspect-square relative flex items-center justify-center group" style={{ perspective: '1200px' }}>
             <div className="absolute w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
            <div className="w-full h-full bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 rounded-2xl flex items-center justify-center text-muted-foreground shadow-2xl shadow-primary/20 backdrop-blur-md border border-white/10 transition-transform duration-500 ease-in-out group-hover:rotate-y-0 group-hover:scale-105" style={{ transformStyle: 'preserve-3d', transform: 'rotateY(-25deg) rotateX(15deg) scale(0.95)' }}>
                <div className="text-center p-4">
                  <h3 className="text-3xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">SUZAKU</h3>
                  <p className="text-muted-foreground mt-2">Network Security Protocol</p>
                </div>
                 <div className="absolute inset-2 border-2 border-primary/30 rounded-lg animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
