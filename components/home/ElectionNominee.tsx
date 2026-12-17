import { Accordion } from "@ark-ui/react/accordion";

import { ChevronDown } from "lucide-react";
import EmbeddedVideo from "./EmbeddedVideo";

export type ElectionProps = {
  name?: string;
  avatar?: string;
  plans?: string[];
  isPrez?: boolean;
  recording?: string;
  overview?: {
    heading: string;
    content: string;
  }[];
  electionOver?: boolean;
};

export default function ElectionNominee({
  name,
  avatar,
  recording,
  plans,
  isPrez,
  overview,
  electionOver,
}: ElectionProps) {
  return (
    <div className="flex flex-col rounded-lg border bg-white dark:bg-black w-[90%] md:w-xl xl:w-2xl">
      <div className="flex flex-1 flex-col p-6">
        {avatar ? (
          <img
            src={avatar}
            alt={name + " photo"}
            className="mx-auto rounded-lg"
          />
        ) : undefined}
        <div className="flex flex-col mt-6 gap-3">
          {name ? (
            <h2 className="font-semibold leading-tight text-lg">{name}</h2>
          ) : undefined}
          <p className="text-blue-600 text-lg dark:text-blue-400">
            Brief overview {electionOver ? undefined : "of candidate"} for{" "}
            {isPrez ? "President" : "Student Board"}-Elect
          </p>
          <Accordion.Root multiple>
            {overview?.map(({ content, heading }) => (
              <Accordion.Item
                key={heading}
                value={heading}
                aria-label={heading}
              >
                <Accordion.ItemTrigger className="flex w-full cursor-pointer items-center gap-2 border-b py-3 font-medium">
                  <span className="flex-1 text-left">{heading}</span>
                  <ChevronDown className="size-4" aria-hidden />
                </Accordion.ItemTrigger>
                <Accordion.ItemContent className="py-3 text-sm">{content}</Accordion.ItemContent>
              </Accordion.Item>
            ))}
          </Accordion.Root>
          <p className="text-blue-600 text-lg dark:text-blue-400">
            {isPrez &&
              electionOver &&
              "How do you plan to contribute to MCBIOS as the president?"}
            {isPrez &&
              !electionOver &&
              "If elected, how do you plan to contribute to MCBIOS as the president?"}
            {!isPrez &&
              electionOver &&
              "How do you plan to contribute to MCBIOS as a board member?"}
            {!isPrez &&
              !electionOver &&
              "If elected, how do you plan to contribute to MCBIOS as a board member?"}
          </p>
          {plans ? (
            <Accordion.Root collapsible>
              {plans.map((plan, idx) => (
                <Accordion.Item
                  key={idx}
                  value={`plan-${idx}`}
                  aria-label={"plans " + idx}
                >
                  <Accordion.ItemTrigger className="flex w-full cursor-pointer items-center gap-2 border-b py-3 font-medium">
                    <span className="flex-1 text-left">
                      {`${plan.split(":")[0]}`}
                    </span>
                  <ChevronDown className="size-4" aria-hidden />
                  </Accordion.ItemTrigger>
                  <Accordion.ItemContent className="py-3 text-sm">
                    {plan.split(":")[1]}
                  </Accordion.ItemContent>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          ) : undefined}
        </div>
      </div>
      <hr className="w-full border-t" />
      {recording && !electionOver ? (
        <div className="items-center gap-2 px-6 pb-6 flex flex-col items-center">
          <p className="text-center text-blue-600 text-lg dark:text-blue-400">
            {name}&apos;s Address
          </p>
          <EmbeddedVideo
            className="mx-auto w-full max-w-md md:w-xl xl:w-2xl"
            src={recording!}
          />
        </div>
      ) : undefined}
    </div>
  );
}
