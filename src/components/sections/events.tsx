import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Calendar, Video, Mic } from "lucide-react";

const events = [
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: "Avalanche Summit 2024",
    date: "October 26-28, 2024",
    location: "Barcelona, Spain",
    description: "Join the core team at the biggest Avalanche event of the year. We'll be on stage presenting the Suzaku v2 roadmap, unveiling new products, and hosting a hands-on workshop on our dual-staking contracts.",
  },
  {
    icon: <Video className="h-8 w-8 text-primary" />,
    title: "Webinar: The Future of Cross-Chain",
    date: "November 15, 2024",
    location: "Virtual",
    description: "A deep dive into the architecture of the Suzaku Relayer Network (SuzakuRN) and how it enables truly secure, trust-minimized, and decentralized interoperability for the entire ecosystem. Featuring live demos and a Q&A with our lead engineers.",
  },
  {
    icon: <Mic className="h-8 w-8 text-primary" />,
    title: "Monthly Community AMA",
    date: "First Thursday of Every Month",
    location: "Discord & X Spaces",
    description: "Ask the core team anything in our live Ask-Me-Anything session. We cover development updates, governance proposals, ecosystem grants, and answer your toughest questions. Your feedback shapes our future.",
  }
]

export function EventsSection() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
        <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Connect With the Community</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Engage with us at upcoming industry events, technical webinars, and our regular community calls. Let's learn from each other and build the future of Web3 together, one block at a time.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 py-12 sm:grid-cols-1 md:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col bg-card/50 backdrop-blur-sm border border-border/20 transition-all duration-300 hover:border-accent hover:shadow-2xl hover:shadow-accent/20 hover:-translate-y-2">
              <CardHeader className="items-center text-center">
                <div className="p-4 rounded-full bg-primary/10 mb-4">
                  {event.icon}
                </div>
                <CardTitle className="font-headline text-lg">{event.title}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{event.date} • {event.location}</p>
              </CardHeader>
              <CardContent className="flex-grow text-center">
                <CardDescription>{event.description}</CardDescription>
              </CardContent>
              <CardFooter className="justify-center">
                <Button asChild variant="outline">
                  <Link href="#">Get Event Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
