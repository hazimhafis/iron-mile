"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    question: "Winter storage?",
    answer:
      "Yes. Iron Mile offers winter storage in a climate-controlled space.",
  },
  {
    question: "Climate controlled?",
    answer: "Yes. Climate-controlled storage is part of the shop offering.",
  },
  {
    question: "Pickup for storage?",
    answer:
      "Pickup and delivery is available. Ask for pickup if you want the shop to collect the bike.",
  },
  {
    question: "Harley only?",
    answer:
      "No. The shop works on all motorcycles, with a passion for Harley-Davidson machines.",
  },
  {
    question: "Storage cost?",
    answer:
      "Storage rates are not published on this site yet. Ask about storage and the shop can answer directly once contact details are posted.",
  },
  {
    question: "Shop location?",
    answer:
      "The street address, phone, and hours are still to be published on this site.",
  },
];

export function StorageFaq() {
  return (
    <Accordion className="faq-list">
      {items.map((item) => (
        <AccordionItem key={item.question} value={item.question} className="faq-item">
          <AccordionTrigger>
            <h2>{item.question}</h2>
          </AccordionTrigger>
          <AccordionContent>
            <p className="faq-answer">{item.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
