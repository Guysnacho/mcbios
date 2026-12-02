"use client";

import {
  Box,
  Card,
  Flex,
  Heading,
  Icon,
  Stack,
  Text,
} from "@chakra-ui/react";
import { formatMoney } from "@/lib/money";
import { useRegistrationCatalog } from "@/lib/registration";
import { LuStar, LuSparkles, LuZap } from "react-icons/lu";

export type MembershipTier = "professional" | "postdoc" | "student";

export interface MembershipPlan {
  id: MembershipTier;
  name: string;
  subtitle: string;
  benefits: string[];
  icon: typeof LuStar;
  color: string;
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "professional",
    name: "Professional",
    subtitle: "For Researchers & Faculty",
    benefits: ["Full voting rights in society", "Leadership board eligibility"],
    icon: LuZap,
    color: "red",
  },
  {
    id: "postdoc",
    name: "Postdoc",
    subtitle: "For Postdoctoral Researchers",
    benefits: ["Career development resources", "Mentorship opportunities"],
    icon: LuSparkles,
    color: "red",
  },
  {
    id: "student",
    name: "Student",
    subtitle: "For Undergraduates & PhDs",
    benefits: ["Scholarship & award eligibility", "Career networking access"],
    icon: LuStar,
    color: "red",
  },
];

interface MembershipPlansProps {
  onPlanSelect?: (plan: MembershipPlan) => void;
  showNote?: boolean;
  variant?: "card" | "inline";
}

export const MembershipPlans = ({
  onPlanSelect,
  showNote = true,
  variant = "card",
}: MembershipPlansProps) => {
  // Prices come from the tiers the org sells in the Conference Suite: a plan card shows the cheapest
  // offer of the tier whose name starts with the plan's ("Postdoc" matches "Postdoctoral"); "—" when the
  // org sells no such tier
  const { data: catalog } = useRegistrationCatalog();
  const priceFor = (plan: MembershipPlan) => {
    const offers =
      catalog?.tiers.find((t) => t.name.toLowerCase().startsWith(plan.id))?.offers ?? [];
    const cheapest = [...offers].sort((a, b) => a.amount - b.amount)[0];
    return cheapest ? (formatMoney(cheapest.amount, cheapest.currency, "en-US") ?? "—") : "—";
  };

  if (variant === "inline") {
    return (
      <Stack gap="8">
        {membershipPlans.map((plan) => (
          <Box
            key={plan.id}
            p="8"
            rounded="32px"
            bg="slate.50"
            borderWidth="2px"
            borderColor="transparent"
            transition="all 0.2s"
            cursor="pointer"
            _hover={{ borderColor: "red.200", bg: "red.50/30" }}
            onClick={() => onPlanSelect?.(plan)}
            role="group"
          >
            <Flex justify="space-between" align="flex-start" mb="6">
              <Box>
                <Heading
                  as="h4"
                  fontSize="xl"
                  fontWeight="black"
                  color="slate.900"
                  textTransform="uppercase"
                  letterSpacing="wider"
                >
                  {plan.name}
                </Heading>
                <Text
                  color="slate.500"
                  fontSize="xs"
                  fontWeight="bold"
                  textTransform="uppercase"
                  letterSpacing="widest"
                  mt="1"
                >
                  {plan.subtitle}
                </Text>

                <Stack
                  gap="3"
                  color="slate.600"
                  fontSize="sm"
                  fontWeight="medium"
                  mt="3"
                >
                  {plan.benefits.map((benefit, idx) => (
                    <Flex key={idx} align="center" gap="3">
                      <Icon color="#800000" boxSize="4">
                        <plan.icon />
                      </Icon>
                      <Text>{benefit}</Text>
                    </Flex>
                  ))}
                </Stack>
              </Box>
              <Box>
                <Text fontSize="4xl" fontWeight="black" color="#800000">
                  {priceFor(plan)}
                </Text>
              </Box>
            </Flex>
          </Box>
        ))}

        {showNote && (
          <Flex
            mt="4"
            p="6"
            bg="red.50/50"
            rounded="2xl"
            borderWidth="1px"
            borderColor="red.100"
            align="center"
            gap="4"
          >
            <Icon color="emerald.600" boxSize="6">
              <LuSparkles />
            </Icon>
            <Text
              fontSize="11px"
              fontWeight="black"
              textTransform="uppercase"
              letterSpacing="widest"
              color="slate.500"
              lineHeight="tight"
            >
              Registration fee for the annual conference includes a
              complimentary one-year membership.
            </Text>
          </Flex>
        )}
      </Stack>
    );
  }

  // Card variant (for home page)
  return (
    <Card.Root
      bg="white"
      _dark={{ bg: "gray.800" }}
      borderRadius="2xl"
      overflow="hidden"
      boxShadow="xl"
    >
      <Box p={{ base: 6, md: 8 }}>
        <Text
          fontSize="sm"
          fontWeight="600"
          textTransform="uppercase"
          letterSpacing="wider"
          color="gray.500"
          _dark={{ color: "gray.400" }}
          mb="6"
        >
          Conference Registration
        </Text>

        <Stack gap="4">
          {membershipPlans.map((plan) => (
            <Box
              key={plan.id}
              p="5"
              borderRadius="xl"
              borderWidth="1px"
              borderColor="gray.200"
              _dark={{ borderColor: "gray.700" }}
              transition="all 0.2s"
              cursor="pointer"
              onClick={() => onPlanSelect?.(plan)}
              _hover={{
                borderColor: "red.300",
                bg: "red.50",
                boxShadow: "0 0 20px rgba(185, 28, 28, 0.15)",
                transform: "translateY(-2px)",
                _dark: { borderColor: "red.600", bg: "red.900" },
              }}
            >
              <Flex justify="space-between" align="flex-start" mb="3">
                <Box>
                  <Text
                    fontWeight="700"
                    color="gray.900"
                    _dark={{ color: "white" }}
                    fontSize="lg"
                  >
                    {plan.name}
                  </Text>
                  <Text
                    fontSize="xs"
                    color="gray.500"
                    textTransform="uppercase"
                    letterSpacing="wide"
                  >
                    {plan.subtitle}
                  </Text>
                </Box>
                <Box textAlign="right">
                  <Flex align="baseline" gap="1">
                    <Text
                      fontSize="3xl"
                      fontWeight="700"
                      color="red.700"
                      _dark={{ color: "red.400" }}
                    >
                      {priceFor(plan)}
                    </Text>
                  </Flex>
                </Box>
              </Flex>
              <Stack gap="2">
                {plan.benefits.map((benefit, idx) => (
                  <Flex key={idx} align="center" gap="2">
                    <Icon color="#B91C1C" boxSize="3.5">
                      <LuStar />
                    </Icon>
                    <Text
                      fontSize="sm"
                      color="gray.600"
                      _dark={{ color: "gray.400" }}
                    >
                      {benefit}
                    </Text>
                  </Flex>
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>

        {showNote && (
          <Flex
            bg="red.50"
            _dark={{ bg: "red.900" }}
            borderRadius="lg"
            p="4"
            gap="3"
            align="flex-start"
            mt="6"
          >
            <Flex
              w="6"
              h="6"
              bg="red.100"
              _dark={{ bg: "red.800" }}
              borderRadius="full"
              align="center"
              justify="center"
              flexShrink={0}
              mt="0.5"
            >
              <Icon color="#B91C1C" boxSize="3">
                <LuSparkles />
              </Icon>
            </Flex>
            <Text
              fontSize="xs"
              color="red.700"
              my="auto"
              _dark={{ color: "red.200" }}
            >
              Registration fee includes complimentary one-year MCBIOS
              membership.
            </Text>
          </Flex>
        )}
      </Box>
    </Card.Root>
  );
};
