import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState, type ComponentProps } from "react";
import Badge from "../ui/Badge";
import Collapsible, {
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/Collapsible";

type FAQ = {
  id: number;
  defaultOpen?: boolean;
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    id: 1,
    question: "How long does a project usually take to complete?",
    answer: "Normally it takes 2-4 weeks to complete a project.",
  },
  {
    id: 2,
    question: "Do you offer both design and development services?",
    answer: "Yes, we offer both design and development services.",
  },
  {
    id: 3,
    question: "Can you redesign an existing website or brand?",
    answer: "Yes, we can redesign an existing website or brand.",
  },
  {
    id: 4,
    question: "What industries do you work with?",
    answer: "We work with all industries.",
  },
  {
    id: 5,
    question: "What is your pricing structure?",
    answer: "We offer a flat rate for each project.",
  },
  {
    id: 6,
    question: "Will I be involved in the design process?",
    answer: "Yes, we will involve you in the design process.",
  },
  {
    id: 7,
    question: "Do you provide ongoing support after services?",
    answer: "Yes, we provide ongoing support after services.",
  },
  {
    id: 8,
    question: "What tools and platforms do you use for projects?",
    answer: "We use the latest tools and platforms for projects.",
  },
];

export default function FAQSection({
  className,
  ...props
}: ComponentProps<"section">) {
  return (
    <section className={className} {...props}>
      <div
        id="faq"
        className={
          "mx-auto px-4 py-20 md:py-[112px] xl:max-w-[1440px] xl:px-[112px]"
        }
      >
        {/* Content */}
        <div className="space-y-4 text-center">
          <Badge className="">
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" /> FAQ
          </Badge>
          <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[558px] lg:text-display-lg">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto w-4/5 px-2 text-md tracking-[0.16px] text-text-secondary md:w-[448px] lg:max-w-[468px] lg:px-0">
            Helpful information to make your project journey smoother, faster,
            and more transparent.
          </p>
        </div>
        <ul className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <FAQItem key={faq.id} {...faq} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function FAQItem({ id, question, answer, defaultOpen = false }: FAQ) {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  return (
    <motion.li
      layout
      className={"h-fit rounded-xl bg-white px-2 md:rounded-[20px]"}
    >
      <Collapsible>
        <CollapsibleTrigger
          className="flex w-full cursor-pointer items-center justify-between px-2 py-6 text-start text-md font-medium text-text-primary xl:px-5"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <p className="flex items-start gap-1.5 text-md font-medium tracking-[0.16px] text-text-primary lg:items-center">
            <span className="mt-1 text-xs tracking-[0.24px] text-text-tertiary">
              {id}/
            </span>
            {question}
          </p>

          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-text-primary">
            {isOpen ? (
              <Minus className="size-[14px]" />
            ) : (
              <Plus className="size-[14px]" />
            )}
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent
          isOpen={isOpen}
          className="rounded-xl px-5 pb-6 tracking-[0.16px] text-text-secondary"
        >
          {answer}
        </CollapsibleContent>
      </Collapsible>
    </motion.li>
  );
}
