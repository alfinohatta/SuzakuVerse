import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star } from "lucide-react";

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Flexible Plans for Every Participant</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Whether you're an individual staker, a professional operator, or a large institution, we have a plan that fits your needs. Start securing the network and earning rewards today with our powerful and flexible platform.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 py-12 sm:grid-cols-1 md:grid-cols-3">
          <Card className="flex flex-col border-2 border-transparent hover:border-accent transition-all duration-300 shadow-lg hover:shadow-2xl bg-background/50 backdrop-blur-sm hover:-translate-y-2">
            <CardHeader className="text-center p-6">
              <CardTitle className="font-headline text-2xl">Delegator</CardTitle>
              <CardDescription>For individuals getting started with staking.</CardDescription>
              <div className="text-4xl font-bold mt-4">Free</div>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow p-6">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Access to staking & curator marketplace</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Delegate to any operator or curator</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Basic portfolio & rewards tracking</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Community Discord & forum support</li>
              </ul>
            </CardContent>
            <CardFooter className="p-6">
              <Button className="w-full" variant="outline">Start Staking</Button>
            </CardFooter>
          </Card>
          <Card className="border-2 border-primary shadow-2xl shadow-primary/20 flex flex-col scale-105 transform-gpu bg-background/70 backdrop-blur-lg relative overflow-hidden">
             <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent blur-2xl opacity-30 animate-pulse"></div>
             <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-semibold flex items-center justify-center gap-2 relative">
                <Star className="w-4 h-4" /> Most Popular <Star className="w-4 h-4" />
             </div>
            <CardHeader className="text-center p-6 relative">
              <CardTitle className="font-headline text-2xl">Pro Operator</CardTitle>
              <CardDescription>For professional validators and node runners.</CardDescription>
              <div className="text-4xl font-bold mt-4">$49<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow p-6 relative">
               <ul className="space-y-2 text-sm">
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />All Delegator features</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Register as a public node operator</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Advanced performance & uptime analytics</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />AI-powered performance recommendations</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Priority ticket & chat support</li>
              </ul>
            </CardContent>
            <CardFooter className="p-6 relative">
              <Button className="w-full shadow-lg shadow-primary/40">Choose Pro</Button>
            </CardFooter>
          </Card>
          <Card className="flex flex-col border-2 border-transparent hover:border-accent transition-all duration-300 shadow-lg hover:shadow-2xl bg-background/50 backdrop-blur-sm hover:-translate-y-2">
            <CardHeader className="text-center p-6">
              <CardTitle className="font-headline text-2xl">Enterprise</CardTitle>
              <CardDescription>For large-scale institutional deployments.</CardDescription>
              <div className="text-4xl font-bold mt-4">Custom</div>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow p-6">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />All Pro Operator features</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Dedicated, private infrastructure options</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />White-glove onboarding & training</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Enterprise-grade 99.9% uptime SLAs</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-primary" />Dedicated account manager & support channel</li>
              </ul>
            </CardContent>
            <CardFooter className="p-6">
              <Button variant="outline" className="w-full">Contact Sales</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
