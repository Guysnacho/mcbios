"use client";

import { PageViewTracker } from "@/components/PageViewTracker";
import { DnaHelix } from "@/components/svg/DnaHelix";
import { Events, useAnalytics } from "@/lib";
import { useOrgId } from "@/lib/useOrgId";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Icon,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import {
  AlertTriangle,
  ChevronLeft,
  Globe,
  Handshake,
  Library,
  Medal,
  MicVocal,
  Sparkles,
} from "lucide-react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { use, useEffect } from "react";
import { LuCircleCheck, LuPartyPopper } from "react-icons/lu";

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = use(searchParams);
  // Accept both `token` (legacy) and the token_hash we now embed in the
  // redirect_to when the email-pub edge function builds the confirm URL.
  const isValid = params.token;
  const orgId = params.org_id as string | undefined;
  // The MCBIOS org_id. When a confirmed user's org matches this we route them
  // to the MCBIOS membership dashboard; otherwise we fall back to the home page.
  const suiteOrgId = useOrgId();
  const isMcbiosOrg = !!orgId && orgId === suiteOrgId;
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    if (isValid) {
      trackEvent(Events.AUTH.SIGNUP_RESULT, {
        success: true,
        org_id: orgId!,
      });
    }
  });

  return (
    <>
      <PageViewTracker event={Events.NAV.CONFIRM} />
      <Head>
        <title>Signup Confirmation</title>
        <meta content="MCBIOS Membership Confirmation | MidSouth Computational Biology and Bioinformatics Society" />
      </Head>

      {/* Hero Section */}
      <Box
        as="section"
        pt="40"
        pb="16"
        bg={{ base: "slate.50", _dark: "gray.900" }}
        position="relative"
        overflow="hidden"
      >
        <Box
          position="absolute"
          right="-80px"
          top="50%"
          transform="translateY(-50%) rotate(-10deg)"
          opacity="0.03"
          display={{ base: "none", lg: "block" }}
        >
          <DnaHelix className="w-48 h-100" color="#800000" opacity="1" />
        </Box>

        <Container
          maxW="6xl"
          px={{ base: 4, sm: 6, lg: 8 }}
          position="relative"
          zIndex="10"
        >
          <Flex
            direction={{ base: "column", lg: "row" }}
            align="center"
            gap={{ base: 8, lg: 12 }}
          >
            {/* Left - Image */}
            <Box
              flex="1"
              maxW={{ base: "350px", lg: "450px" }}
              order={{ base: 2, lg: 1 }}
            >
              <Image
                src="/images/conferenceroom.avif"
                alt="Wood Conference Room, Photo by Aditya Sethia on Unsplash"
                width={800}
                height={700}
                style={{ borderRadius: "24px", objectFit: "cover" }}
              />
            </Box>

            {/* Right - Content */}
            <Box flex="1" order={{ base: 1, lg: 2 }}>
              {isValid ? (
                <>
                  <Flex align="center" gap="3" mb="4">
                    <Flex
                      p="3"
                      bg={{ base: "emerald.100", _dark: "emerald.900" }}
                      rounded="xl"
                      align="center"
                      justify="center"
                    >
                      <Icon color={{ base: "emerald.700", _dark: "emerald.300" }} boxSize="6">
                        <LuPartyPopper />
                      </Icon>
                    </Flex>
                    <Text
                      fontSize="sm"
                      fontWeight="bold"
                      textTransform="uppercase"
                      letterSpacing="widest"
                      color={{ base: "emerald.700", _dark: "emerald.300" }}
                    >
                      Welcome Aboard
                    </Text>
                  </Flex>
                  <Heading
                    as="h1"
                    fontSize={{ base: "3xl", md: "4xl" }}
                    fontWeight="black"
                    color={{ base: "slate.900", _dark: "white" }}
                    mb="4"
                    lineHeight="tight"
                  >
                    Thank You for Joining MCBIOS
                  </Heading>
                  <Text fontSize="lg" color={{ base: "slate.600", _dark: "gray.300" }} lineHeight="relaxed">
                    We appreciate your contribution and time! Your membership
                    helps advance computational biology and bioinformatics in
                    the MidSouth region.
                  </Text>
                </>
              ) : (
                <>
                  <Flex align="center" gap="3" mb="4">
                    <Flex
                      p="3"
                      bg={{ base: "orange.100", _dark: "orange.900" }}
                      rounded="xl"
                      align="center"
                      justify="center"
                    >
                      <Icon color={{ base: "orange.700", _dark: "orange.300" }} boxSize="6">
                        <AlertTriangle />
                      </Icon>
                    </Flex>
                    <Text
                      fontSize="sm"
                      fontWeight="bold"
                      textTransform="uppercase"
                      letterSpacing="widest"
                      color={{ base: "orange.700", _dark: "orange.300" }}
                    >
                      Oops
                    </Text>
                  </Flex>
                  <Heading
                    as="h1"
                    fontSize={{ base: "3xl", md: "4xl" }}
                    fontWeight="black"
                    color={{ base: "slate.900", _dark: "white" }}
                    mb="4"
                    lineHeight="tight"
                  >
                    Something Went Wrong
                  </Heading>
                  <Text fontSize="lg" color={{ base: "slate.600", _dark: "gray.300" }} lineHeight="relaxed">
                    If you were in the middle of a registration, please try
                    again later or reach out to us. If you got here by accident,
                    no worries!
                  </Text>
                </>
              )}

              <Button
                asChild
                mt="8"
                size="lg"
                bg={isValid ? "red.700" : "orange.600"}
                color="white"
                fontWeight="bold"
                _hover={{ bg: isValid ? "red.800" : "orange.700" }}
              >
                <Link
                  href={
                    isValid && isMcbiosOrg
                      ? "/membership?confirmed=true"
                      : isValid
                        ? "https://mcbios.com"
                        : "/"
                  }
                >
                  <ChevronLeft size={18} />
                  {isValid && isMcbiosOrg ? "Go to Membership" : "Return Home"}
                </Link>
              </Button>
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* Benefits Section - Only show if valid */}
      {isValid && (
        <Box
          as="section"
          py="20"
          bg={{ base: "white", _dark: "gray.950" }}
          position="relative"
          overflow="hidden"
        >
          <Box
            position="absolute"
            left="-60px"
            bottom="-80px"
            opacity="0.02"
            transform="rotate(15deg)"
            display={{ base: "none", xl: "block" }}
          >
            <DnaHelix className="w-48 h-100" color="#800000" opacity="1" />
          </Box>

          <Container
            maxW="6xl"
            px={{ base: 4, sm: 6, lg: 8 }}
            position="relative"
            zIndex="10"
          >
            <Flex align="center" gap="3" mb="3" justify="center">
              <Icon color="red.700" boxSize="5">
                <Sparkles />
              </Icon>
              <Text
                fontSize="sm"
                fontWeight="bold"
                textTransform="uppercase"
                letterSpacing="widest"
                color="red.700"
              >
                Member Benefits
              </Text>
            </Flex>
            <Heading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="black"
              color={{ base: "slate.900", _dark: "white" }}
              mb="12"
              textAlign="center"
            >
              What You Get as a Member
            </Heading>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
              {perks.map((perk, idx) => (
                <Box
                  key={idx}
                  p="6"
                  bg={{ base: "slate.50", _dark: "gray.800" }}
                  rounded="2xl"
                  borderWidth="1px"
                  borderColor={{ base: "slate.200", _dark: "gray.700" }}
                  transition="all 0.2s"
                  _hover={{ borderColor: "red.200", shadow: "md" }}
                >
                  <Flex
                    w="12"
                    h="12"
                    bg="red.100"
                    rounded="xl"
                    align="center"
                    justify="center"
                    mb="4"
                  >
                    <Icon color="red.700" boxSize="6">
                      <perk.icon />
                    </Icon>
                  </Flex>
                  <Heading
                    as="h3"
                    fontSize="md"
                    fontWeight="bold"
                    color={{ base: "slate.900", _dark: "white" }}
                    mb="2"
                  >
                    {perk.heading}
                  </Heading>
                  <Text fontSize="sm" color={{ base: "slate.600", _dark: "gray.300" }} lineHeight="relaxed">
                    {perk.blurb}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>

            <Flex
              mt="12"
              p="6"
              bg={{ base: "emerald.50", _dark: "emerald.950" }}
              rounded="2xl"
              borderWidth="1px"
              borderColor={{ base: "emerald.200", _dark: "emerald.800" }}
              align="center"
              justify="center"
              gap="3"
            >
              <Icon color={{ base: "emerald.600", _dark: "emerald.400" }} boxSize="5">
                <LuCircleCheck />
              </Icon>
              <Text color={{ base: "emerald.800", _dark: "emerald.200" }} fontWeight="medium">
                Your membership is now active. Check your email for next steps!
              </Text>
            </Flex>
          </Container>
        </Box>
      )}
    </>
  );
}

const perks = [
  {
    icon: Globe,
    heading: "Global Research Network",
    blurb:
      "Connect with leading scientists, data analysts, and bioinformatics innovators. Collaborate, exchange ideas, and build partnerships.",
  },
  {
    icon: MicVocal,
    heading: "Priority Speaker Consideration",
    blurb:
      "Get early consideration for speaker slots at panels, lightning talks, and workshops across our events.",
  },
  {
    icon: Sparkles,
    heading: "Research Spotlight",
    blurb:
      "Feature your publications, lab breakthroughs, or datasets in our monthly Member Highlights newsletter.",
  },
  {
    icon: Library,
    heading: "On-Demand Learning Hub",
    blurb:
      "Unlock a growing library of conference recordings, technical tutorials, and expert interviews.",
  },
  {
    icon: Handshake,
    heading: "Mentorship Programs",
    blurb:
      "Join structured mentorship circles pairing early-career researchers with senior scientists and industry experts.",
  },
  {
    icon: Medal,
    heading: "Annual Awards & Recognition",
    blurb:
      "Be eligible for member-only awards celebrating innovation, leadership, and outstanding contributions.",
  },
];
