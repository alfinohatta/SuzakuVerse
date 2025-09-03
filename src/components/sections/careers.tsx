import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const openings = [
  {
    title: "Senior Solidity Engineer",
    location: "Remote (Global)",
    description: "Architect, design, and implement the core smart contracts that power the Suzaku protocol. You'll work on our novel dual-staking mechanism, governance modules, and cross-chain communication protocols, pushing the boundaries of what's possible in decentralized systems."
  },
  {
    title: "Frontend Engineer (React/Next.js)",
    location: "Remote (Global)",
    description: "Build beautiful, intuitive, and performant user interfaces for our dApps, staking marketplace, and main website. You will be responsible for turning complex blockchain data into elegant, user-friendly dashboards and visualizations that empower our users."
  },
  {
    title: "Head of Community & Growth",
    location: "Remote (Global)",
    description: "Lead our global community and marketing strategies. Drive user adoption, foster vibrant engagement across all our channels, and be the public voice of the Suzaku Network. You will cultivate a world-class community of developers, stakers, and partners."
  },
  {
    title: "DevOps & Infrastructure Engineer",
    location: "Remote (Global)",
    description: "Maintain and scale our critical infrastructure, ensuring high availability, security, and performance for all network services including validators, relayers, and APIs. Automation, reliability, and security are paramount in this role."
  },
  {
    title: "Protocol Research Scientist",
    location: "Remote (Global)",
    description: "Explore new frontiers in cryptoeconomics, consensus mechanisms, and decentralized systems. Your research will directly shape the future evolution and security of the Suzaku protocol, contributing to foundational academic and practical advancements in the field."
  },
  {
    title: "Technical Writer",
    location: "Remote (Global)",
    description: "Create clear, concise, and comprehensive documentation for developers, node operators, and end-users. You will be the bridge between our complex technology and the people who use it, making sophisticated concepts accessible to a broad audience."
  }
]

export function CareersSection() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Join Our Mission to Decentralize Trust</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a globally distributed team of passionate builders, researchers, and innovators united by a common goal. If you are driven to build the future of decentralized infrastructure and solve some of the hardest problems in Web3, we invite you to join our journey.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-1 md:grid-cols-3">
          {openings.map((job) => (
            <Card key={job.title} className="group relative flex flex-col bg-card/50 backdrop-blur-sm border border-border/20 transition-all duration-300 hover:border-accent hover:shadow-2xl hover:shadow-accent/20 hover:-translate-y-2">
               <div className="absolute -inset-px bg-gradient-to-r from-accent/50 to-primary/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg"></div>
              <CardHeader className="relative">
                <CardTitle className="font-headline">{job.title}</CardTitle>
                <CardDescription>{job.location}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow relative">
                <p className="text-muted-foreground">{job.description}</p>
              </CardContent>
              <CardFooter className="relative">
                <Button asChild variant="secondary" className="w-full">
                  <Link href="#">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
