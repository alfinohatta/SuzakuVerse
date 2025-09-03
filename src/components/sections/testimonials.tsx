import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Validator Operator, P-Chain",
    text: "Suzaku Network made it incredibly simple to scale our validator setup. The dual-staking model provides a level of economic security and peace of mind we didn't have before. Our uptime and rewards have never been better, and the onboarding was seamless. A must-have for any serious operator."
  },
  {
    name: "Samantha Lee",
    role: "Lead Developer, Fuji Finance",
    text: "The Suzaku Relayer Network is a game-changer for cross-chain communication. We built our multi-subnet stablecoin on SuzakuRN; it's fast, reliable, and truly censorship-resistant. It's the essential backbone for any serious cross-chain dApp on Avalanche."
  },
  {
    name: "Michael Chen",
    role: "Staker & Liquidity Provider",
    text: "As a staker, the curator marketplace is fantastic. I can easily delegate to top-performing operators vetted by the community. It takes the guesswork out of staking, minimizes my risk, and maximizes my returns without needing to be an expert. It's DeFi staking, but simplified and safer."
  },
   {
    name: "Dr. Eva Rostova",
    role: "Protocol Researcher, Cryptoconomy Labs",
    text: "The cryptoeconomic design of Suzaku's dual-staking system is fascinating. It presents a novel and robust approach to solving the shared security challenges that many PoS networks face. The formal proofs are rigorous and compelling, representing a significant step forward in the space."
  }
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What Our Community is Building With Suzaku</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear directly from the developers, stakers, and operators who are building and securing the future of Web3 with the Suzaku Network. Their success is our success.
            </p>
          </div>
        </div>
        <div className="py-12">
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full flex flex-col bg-card/50 backdrop-blur-md border border-border/20 shadow-lg hover:shadow-xl transition-shadow duration-300 hover:border-primary">
                      <CardContent className="flex flex-col items-center text-center p-6 flex-grow">
                        <Avatar className="w-20 h-20 mb-4 border-2 border-primary/50 ring-4 ring-primary/20">
                           <AvatarFallback className="bg-gradient-to-br from-primary/20 to-accent/20">{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <p className="text-lg font-semibold font-headline">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground mb-4">{testimonial.role}</p>
                        <p className="text-muted-foreground text-sm flex-grow">"{testimonial.text}"</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="shadow-lg bg-background/50 backdrop-blur-sm" />
            <CarouselNext className="shadow-lg bg-background/50 backdrop-blur-sm" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
