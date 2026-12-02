"use client";

import { Field } from "@/components/ui/field";
import { Events, useAnalytics } from "@/lib";
import { RegistrationPicker } from "@/components/RegistrationPicker";
import { emptySelection, hasSelection, type Selection } from "@/lib/catalog";
import { fetchCatalog, registrationPhase, useRegistrationCatalog } from "@/lib/registration";
import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Separator,
  Spinner,
  Stack,
  Steps,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { PaymentHandler } from "./dashboard/PaymentHandler";

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", DATE_FORMAT);

/**
 * Conference registration. Whether it is open, which tiers and add-ons are on sale, and what is
 * left comes from the Conference Suite: the org's registration window (Settings), subscription and
 * catalog. Nothing here is hardcoded per year or per kind of attendee.
 */
export const ConferenceRegistration = () => {
  const [selection, setSelection] = useState<Selection>(emptySelection());
  const [failure, setFailure] = useState<string>();
  const [email, setEmail] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [institution, setInstitution] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const { trackEvent } = useAnalytics();

  const { data, error, isLoading, mutate } = useRegistrationCatalog();
  const phase = registrationPhase(data);
  const open = phase.kind === "open";
  const startDate = data?.registration.startDate ?? null;
  const endDate = data?.registration.endDate ?? null;
  const notYetOpen = phase.kind === "opens_soon";
  const passed = phase.kind === "closed" && !!endDate && new Date().toISOString().slice(0, 10) > endDate;

  const goToNext = () => setActiveStep((prev) => prev + 1);
  const goToPrevious = () => setActiveStep((prev) => prev - 1);

  const isInvalid =
    email === "" ||
    !(email.includes("@") && email.includes(".")) ||
    fname === "" ||
    lname === "" ||
    institution === "";

  if (isLoading) {
    return (
      <Flex justify="center" py={10}>
        <Spinner />
      </Flex>
    );
  }

  if (error || !open) {
    return (
      <section>
        <div className="w-3/4 xl:w-1/2 mx-auto space-y-5">
          <Stack align="center" my={5} gap={3}>
            <Heading fontSize="4xl" textAlign="center">
              MCBIOS Conference Registration
            </Heading>
            <Separator />
            {passed ? (
              <Text color={{ base: "gray.600", _dark: "gray.300" }}>
                Thank you to everyone who contributed to the conference via
                registrations, poster submissions, volunteering, sponsorships,
                and everything in between. Registration closed on{" "}
                {formatDate(endDate!)}.
              </Text>
            ) : notYetOpen ? (
              <Text color={{ base: "gray.600", _dark: "gray.300" }}>
                Registration opens on {formatDate(startDate!)}. Check back
                then!
              </Text>
            ) : (
              <Text color={{ base: "gray.600", _dark: "gray.300" }}>
                Registration is not open right now. Please check back soon.
              </Text>
            )}
          </Stack>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="w-3/4 xl:w-1/2 mx-auto space-y-5">
        <Stack align="center" my={5} gap={3}>
          <Heading fontSize="4xl" textAlign="center">
            MCBIOS Conference Registration
          </Heading>
          {endDate && <Text>Conference date: {formatDate(endDate)}</Text>}
          <Separator />
          <Text color={{ base: "gray.600", _dark: "gray.300" }}>
            If you haven&apos;t already and plan on attending this year&apos;s
            conference please pay your registration fees. Registration fees
            include access to all scientific sessions, meals, receptions,
            banquet, and 1 year of MCBIOS membership. Membership gives you
            access to past conference recordings, upcoming elections, and more!
          </Text>
        </Stack>

        <Steps.Root step={activeStep} count={3}>
          <Steps.List>
            <Steps.Item index={0} title="Contact Info" />
            <Steps.Item index={1} title="Registration Tier" />
            <Steps.Item index={2} title="Payment" />
          </Steps.List>
        </Steps.Root>

        {activeStep === 0 && (
          <Box rounded="lg" bg={{ base: "white", _dark: "black" }} p={8}>
            <Stack gap={4}>
              <Box
                bg={{ base: "blue.50", _dark: "blue.900" }}
                border="1px solid"
                borderColor={{ base: "blue.200", _dark: "blue.700" }}
                rounded="md"
                p={4}
              >
                <Text
                  fontSize="sm"
                  color={{ base: "blue.800", _dark: "blue.200" }}
                  fontWeight="medium"
                >
                  Important: Please enter the name and email address of the
                  person who will be attending the conference — not the
                  purchaser&apos;s information (if different). We use this
                  information to identify attendees, and registrations with
                  mismatched names or emails may not be found.
                </Text>
              </Box>
              <Stack direction={["column", null, "row"]} justify="space-evenly">
                <Box>
                  <Field label="First Name" required>
                    <Input
                      type="text"
                      inputMode="text"
                      autoComplete="given-name"
                      onChange={(e) => setFname(e.currentTarget.value)}
                      value={fname}
                    />
                  </Field>
                </Box>
                <Box>
                  <Field label="Last Name" required>
                    <Input
                      type="text"
                      inputMode="text"
                      autoComplete="family-name"
                      onChange={(e) => setLname(e.currentTarget.value)}
                      value={lname}
                    />
                  </Field>
                </Box>
              </Stack>
              <Field label="Email address" required>
                <Input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  onChange={(e) => setEmail(e.currentTarget.value)}
                  value={email}
                />
              </Field>
              <Field label="Institution" required>
                <Input
                  type="text"
                  inputMode="text"
                  onChange={(e) => setInstitution(e.currentTarget.value)}
                  value={institution}
                />
              </Field>
              <Flex justify="space-around" my={5}>
                <Button
                  type="submit"
                  onClick={() => {
                    trackEvent(Events.REGISTRATION.CONTACT_INFO_SUBMITTED, {
                      institution,
                      tier: "unknown",
                    });
                    goToNext();
                  }}
                  colorPalette="green"
                  disabled={isInvalid}
                  className="mx-auto"
                  w="50%"
                >
                  Next
                </Button>
              </Flex>
            </Stack>
          </Box>
        )}

        {activeStep === 1 && data && (
          <>
            <Box rounded="lg" bg={{ base: "white", _dark: "black" }} p={8}>
              <RegistrationPicker
                catalog={data}
                selection={selection}
                onChange={(next) => {
                  if (next.tierOfferId && next.tierOfferId !== selection.tierOfferId) {
                    trackEvent(Events.REGISTRATION.TIER_SELECTED, { tier: next.tierOfferId });
                  }
                  setSelection(next);
                }}
                onApplyCode={async (code) => {
                  // Replace the catalog in place: what was typed is not lost
                  const next = await fetchCatalog(code);
                  await mutate(next, { revalidate: false });
                  return next.codeValid === true;
                }}
              />
            </Box>
            <Flex justify="center" gap={2} my={5}>
              <Button
                onClick={() => {
                  trackEvent(Events.REGISTRATION.BACK_FROM_TIER, {});
                  goToPrevious();
                }}
              >
                Back
              </Button>
              <Button
                type="submit"
                onClick={() => {
                  trackEvent(Events.REGISTRATION.TIER_STEP_SUBMITTED, {
                    tier: selection.tierOfferId ?? "none",
                  });
                  setFailure(undefined);
                  goToNext();
                }}
                colorPalette="green"
                disabled={!selection.tierOfferId}
              >
                Next
              </Button>
            </Flex>
          </>
        )}

        {data && hasSelection(selection) && activeStep === 2 && (
          <>
            {failure && (
              <Text role="alert" color={{ base: "red.700", _dark: "red.300" }} textAlign="center">
                {failure}
              </Text>
            )}
            <PaymentHandler
              catalog={data}
              selection={selection}
              email={email}
              fname={fname}
              lname={lname}
              institution={institution}
              onError={setFailure}
            />
            <Flex justify="space-around" my={5}>
              <Button
                onClick={() => {
                  trackEvent(Events.REGISTRATION.BACK_FROM_PAYMENT, {
                    tier: selection.tierOfferId ?? "none",
                  });
                  goToPrevious();
                }}
                className="mx-auto"
                w="50%"
              >
                Back
              </Button>
            </Flex>
          </>
        )}
      </div>
    </section>
  );
};
