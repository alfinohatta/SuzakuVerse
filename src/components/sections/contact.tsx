import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Twitter, Linkedin, Github, Send } from "lucide-react";
import Link from "next/link";

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
        <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Let's Build the Future Together</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Have a question, a partnership proposal, or just want to geek out about the future of decentralization? Our virtual door is always open. We're passionate about collaboration and would love to hear from you.
              </p>
            </div>
            <div className="space-y-4 text-lg">
              <div className="flex items-center gap-4 p-4 rounded-lg bg-background/30 backdrop-blur-sm border border-border/20 shadow-inner">
                  <h3 className="font-semibold whitespace-nowrap">General Inquiries:</h3>
                  <a href="mailto:hello@suzakuverse.io" className="text-primary hover:underline truncate">hello@suzakuverse.io</a>
              </div>
               <div className="flex items-center gap-4 p-4 rounded-lg bg-background/30 backdrop-blur-sm border border-border/20 shadow-inner">
                  <h3 className="font-semibold whitespace-nowrap">Partnerships:</h3>
                  <a href="mailto:partners@suzakuverse.io" className="text-primary hover:underline truncate">partners@suzakuverse.io</a>
              </div>
              <div className="space-y-2 pt-4">
                  <h3 className="font-semibold text-xl">Follow Our Journey:</h3>
                  <div className="flex gap-4">
                    <Link href="#" aria-label="Twitter" className="p-3 rounded-full bg-background/30 hover:bg-primary hover:text-primary-foreground transition-colors duration-300 shadow-lg hover:shadow-primary/40">
                      <Twitter className="h-6 w-6" />
                    </Link>
                     <Link href="#" aria-label="LinkedIn" className="p-3 rounded-full bg-background/30 hover:bg-primary hover:text-primary-foreground transition-colors duration-300 shadow-lg hover:shadow-primary/40">
                      <Linkedin className="h-6 w-6" />
                    </Link>
                     <Link href="#" aria-label="GitHub" className="p-3 rounded-full bg-background/30 hover:bg-primary hover:text-primary-foreground transition-colors duration-300 shadow-lg hover:shadow-primary/40">
                      <Github className="h-6 w-6" />
                    </Link>
                  </div>
              </div>
            </div>
          </div>
          <div className="bg-background/30 backdrop-blur-md rounded-2xl p-8 border border-border/20 shadow-2xl">
            <form className="flex flex-col items-start space-y-4">
                <div className="w-full space-y-2">
                <Label htmlFor="name" className="text-lg">Name</Label>
                <Input id="name" placeholder="Enter your name" required className="bg-background/50 border-border/50 text-base shadow-inner" />
                </div>
                <div className="w-full space-y-2">
                <Label htmlFor="email" className="text-lg">Email</Label>
                <Input id="email" type="email" placeholder="Enter your email" required className="bg-background/50 border-border/50 text-base shadow-inner" />
                </div>
                <div className="w-full space-y-2">
                <Label htmlFor="message" className="text-lg">Message</Label>
                <Textarea id="message" placeholder="How can we help you build the future?" className="min-h-[140px] bg-background/50 border-border/50 text-base shadow-inner" required />
                </div>
                <Button type="submit" size="lg" className="shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-shadow">
                    Send Message <Send className="ml-2 h-4 w-4"/>
                </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
