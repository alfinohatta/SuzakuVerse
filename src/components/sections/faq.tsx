import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What specific problem does Suzaku Network solve for L1 blockchains?",
    answer: "Suzaku addresses the critical challenge of scaling cryptoeconomic security for new and existing Layer-1 blockchains, particularly within the Avalanche ecosystem. Traditional single-token staking models often lead to validator set centralization and are vulnerable to the token's price volatility. Suzaku's framework provides a turnkey, highly robust, and decentralized security solution from day one, allowing chains to inherit security rather than building it from scratch."
  },
  {
    question: "How does the dual-staking mechanism enhance security?",
    answer: "Dual-staking enhances security by diversifying the collateral required to become a validator. By combining the L1's native token with a basket of high-quality, liquid assets (like AVAX LSTs, BTC.b, or stablecoins), the cost to corrupt the network increases exponentially. An attacker would need to acquire a significant amount of multiple, distinct assets, making economic attacks far more expensive and complex to execute than in single-asset systems."
  },
  {
    question: "What is the role of a 'Curator' in the Suzaku ecosystem?",
    answer: "Curators are expert participants who vet node operators and create curated 'baskets' or indexes of validators based on performance, uptime, and other risk metrics. Stakers can delegate their assets to these baskets, effectively outsourcing their due diligence to a trusted expert. This system simplifies participation for passive stakers and fosters a meritocracy of high-quality node operators, which in turn benefits the entire network's health and security."
  },
  {
    question: "Is the Suzaku Relayer Network (SuzakuRN) just another interoperability bridge?",
    answer: "No. While SuzakuRN can be used to build bridges, it is fundamentally a generic, censorship-resistant messaging layer. It allows any dApp to send and receive arbitrary data packets across different Avalanche chains (C-Chain, X-Chain, P-Chain, and any Subnet) in a secure and verifiable way. This opens up a vast design space for complex cross-chain applications far beyond simple asset transfers, including cross-chain governance, contract calls, and shared state."
  },
  {
    question: "How is governance managed within the Suzaku Network?",
    answer: "The Suzaku Network is governed by its native token holders through a decentralized autonomous organization (DAO). Governance participants can propose and vote on key parameter changes, protocol upgrades, treasury allocations, and other critical decisions. Our goal is to foster a fully decentralized and community-driven protocol where the community has complete ownership and control over the network's evolution and future direction."
  }
]

export function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-aurora-2">
       <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have questions? We've got answers. Here are some of the most common things people ask about the Suzaku Network, our technology, and our mission to build a more secure Web3.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl w-full py-12">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-background/50 backdrop-blur-md border border-border/20 rounded-lg shadow-lg px-6 transition-all hover:border-primary/50">
                <AccordionTrigger className="text-lg font-headline text-left hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-left text-base pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
