"use client";

import { toaster } from "@/components/toaster";
import { MembershipPlans } from "@/components/MembershipPlans";
import { DnaHelix } from "@/components/svg/DnaHelix";
import { useRegistrationStatus } from "@/lib/registration";
import { Events, membershipBenefits } from "@/lib/constants";
import { PageViewTracker } from "@/components/PageViewTracker";
import {
  ArrowRight,
  CheckCircle,
  GraduationCap,
  Lightbulb,
  MapPin,
  MessageSquare,
  Target,
  TriangleAlert,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { use } from "react";

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = use(searchParams);
  const router = useRouter();
  const registration = useRegistrationStatus();

  setTimeout(() => {
    if (params.error_description) {
      toaster.create({
        description: params.error_description,
        type: "warning",
        duration: 8000,
        closable: true,
      });
    } else if (params.token || params.code) {
      toaster.create({
        title: "Thank you for your verification",
        description:
          "You are free to continue with your conference registration or any other activities!",
        type: "success",
        duration: 8000,
        closable: true,
      });
    }
  }, 500);

  return (
    <div>
      <PageViewTracker event={Events.NAV.HOME} />
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white dark:bg-zinc-900">
        {/* Background DNA Helix decorations */}
        <div className="absolute -right-20 top-0 h-full opacity-5 hidden xl:block">
          <DnaHelix className="h-full" color="currentColor" opacity="1" />
        </div>
        <div className="absolute -left-20 bottom-0 h-[60%] opacity-3 hidden lg:block">
          <DnaHelix className="h-full" color="currentColor" opacity="1" />
        </div>

        <div className="mx-auto w-full px-4 md:px-6 lg:px-8 max-w-7xl py-12 md:py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="flex flex-col gap-6">
                {/* Badge */}
                <span className="badge px-3 py-1 bg-red-50 text-red-800 border-0 dark:bg-red-950 dark:text-red-200 rounded-full w-[fit-content] text-xs font-semibold uppercase tracking-wide">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    {registration.open
                      ? "MCBIOS 2027 Registration is open!"
                      : "MCBIOS 2027 Registration opening soon!"}
                  </div>
                </span>

                {/* Headline */}
                <img
                  src="/images/logo.jpg"
                  alt="MCBIOS"
                  className="w-[250px] lg:w-[300px]"
                />
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.1] text-zinc-900 dark:text-white">
                  Frontiers of{" "}
                  <span className="text-red-800 dark:text-red-400">
                    Computational
                  </span>
                  <br />
                  <span className="text-red-800 dark:text-red-400">
                    Biology
                  </span>{" "}
                  & Data
                </h1>

                {/* Subtext */}
                <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-lg">
                  Advancing the MidSouth research community through innovation,
                  interdisciplinary collaboration, and excellence in
                  bioinformatics education since 2004.
                </p>

                {/* CTA Buttons */}
                <div className="flex gap-4 flex-wrap">
                  <button
                    type="button"
                    disabled={!registration.open}
                    onClick={() => router.push("/events")}
                    className="btn btn-lg bg-red-800 text-white font-semibold hover:bg-red-950"
                  >
                    {registration.open
                      ? "Register for 2027"
                      : registration.label}
                    <ArrowRight size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push("/leadership")}
                    className="btn btn-outline btn-lg border-zinc-300 text-zinc-700 dark:border-zinc-600 dark:text-zinc-200 font-medium"
                  >
                    Learn More
                  </button>
                </div>

                {/* Stats */}
                <div className="flex gap-6 md:gap-10 mt-4 flex-wrap">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-2xl md:text-3xl font-bold text-red-800 dark:text-red-400">
                        {stat.value}
                      </p>
                      <p className="text-xs text-zinc-500 uppercase tracking-wide dark:text-zinc-400">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="relative">
              {/* Background box with tilt */}
              <div className="absolute -top-4 -left-4 -right-4 -bottom-4 bg-red-950/5 dark:bg-red-400/10 rounded-[40px] [transform:rotate(-3deg)]" />
              <div className="relative rounded-[32px] overflow-hidden shadow-2xl [transform:rotate(2deg)]">
                <img
                  src="/images/banners/lab-hero.png"
                  alt="Laboratory research"
                  className="w-full h-[300px] md:h-[400px] object-cover"
                />
                {/* Decorative overlay */}
                <div className="absolute top-0 left-0 right-0 bottom-0 bg-linear-to-t from-black/24 to-transparent" />
              </div>

              {/* Research Focus Card */}
              <div className="flex flex-col border relative md:absolute md:-bottom-6 md:-right-6 mt-4 md:mt-0 max-w-full md:max-w-[280px] bg-white dark:bg-zinc-800 shadow-xl rounded-xl p-4">
                <div className="flex gap-3">
                  <div className="flex w-10 h-10 bg-red-100 dark:bg-red-950 rounded-lg items-center justify-center shrink-0">
                    <TriangleAlert
                      size={20}
                      className="shrink-0 size-4 text-red-600 dark:text-red-400"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-zinc-900 dark:text-white">
                      Research Focus
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Bridging the critical gap between raw biological data and
                      clinical computational insights.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Society Objectives Section */}
      <div className="py-16 md:py-24 bg-zinc-50 dark:bg-zinc-800 relative">
        {/* Background decoration */}
        <div className="absolute right-0 top-[50%] [transform:translateY(-50%)] opacity-2 hidden lg:block">
          <DnaHelix className="h-96" color="currentColor" opacity="1" />
        </div>

        <div className="mx-auto w-full px-4 md:px-6 lg:px-8 max-w-7xl relative">
          <div className="flex flex-col gap-12">
            {/* Section Header */}
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold uppercase tracking-wider text-red-600 dark:text-red-400 mb-2">
                Our Mission
              </p>
              <h2 className="leading-tight text-2xl md:text-3xl lg:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
                Society Objectives
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg">
                MCBIOS is dedicated to creating a vibrant ecosystem where data
                science meets biological innovation.
              </p>
            </div>

            {/* Objectives Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {objectives.map((objective) => (
                <div
                  key={objective.title}
                  className="flex flex-col border bg-white dark:bg-zinc-900 dark:border-zinc-700 rounded-xl p-6 shadow-sm border border-zinc-100 transition-all hover:shadow-md hover:[transform:translateY(-2px)]"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex w-12 h-12 bg-red-50 dark:bg-red-950 rounded-lg items-center justify-center">
                      <objective.icon
                        size={24}
                        className="shrink-0 size-4 text-red-600 dark:text-red-400"
                      />
                    </div>
                    <h3 className="leading-tight text-lg font-semibold text-zinc-900 dark:text-white">
                      {objective.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {objective.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Membership Section */}
      <div className="py-16 md:py-24 bg-zinc-800 dark:bg-zinc-950 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute left-0 top-0 h-full opacity-5 hidden lg:block">
          <DnaHelix className="h-full" color="white" opacity="1" />
        </div>

        <div className="mx-auto w-full px-4 md:px-6 lg:px-8 max-w-7xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-start">
            {/* Left - Benefits */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="leading-tight text-2xl md:text-3xl font-bold text-white mb-4">
                  Join the MCBIOS Community
                </h2>
                <p className="text-zinc-300 text-lg">
                  Unlock exclusive benefits and professional networking in the
                  premier bioinformatics network of the MidSouth.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {membershipBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="flex w-6 h-6 bg-red-600 rounded-full items-center justify-center shrink-0">
                      <CheckCircle size={14} color="white" />
                    </div>
                    <p className="text-zinc-200 text-sm uppercase tracking-wide">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 items-center mt-4">
                <button
                  type="button"
                  disabled={!registration.open}
                  onClick={() => router.push("/events")}
                  className="btn btn-outline btn-lg border-white text-white hover:bg-white/6"
                >
                  {registration.open ? "Register for 2027" : registration.label}
                </button>
              </div>
            </div>

            {/* Right - Pricing Cards */}
            <MembershipPlans
              variant="card"
              onPlanSelect={() => router.push("/membership")}
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 md:py-24 bg-zinc-100 dark:bg-zinc-900 relative">
        <div className="mx-auto w-full px-4 md:px-6 lg:px-8 max-w-4xl">
          <div className="flex flex-col border bg-white dark:bg-zinc-800 rounded-2xl shadow-xl overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute -right-10 -top-10 opacity-5">
              <DnaHelix
                className="h-64 w-32"
                color="currentColor"
                opacity="1"
              />
            </div>

            <div className="p-8 md:p-12 text-center relative">
              <h2 className="leading-tight text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                Ready to shape the future of bioinformatics?
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-lg mx-auto">
                Join our community of researchers, educators, and innovators
                making a difference in computational biology.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button
                  type="button"
                  disabled={!registration.open}
                  onClick={() => router.push("/events")}
                  className="btn btn-outline btn-lg border-zinc-300 text-zinc-700 dark:border-zinc-600 dark:text-zinc-200 font-medium"
                >
                  {registration.open ? "Register for 2027" : registration.label}
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/membership")}
                  className="btn btn-lg bg-red-800 text-white font-semibold hover:bg-red-950"
                >
                  Become a Member
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Nav (Mobile) */}
      {/* <Box
        display={{ base: "block", lg: "none" }}
        position="fixed"
        bottom={0}
        left={0}
        right={0}
        bg="white"
        _dark={{ bg: "gray.900", borderColor: "gray.700" }}
        borderTopWidth="1px"
        borderColor="gray.200"
        py={3}
        px={4}
        zIndex={999}
        boxShadow="0 -4px 6px -1px rgba(0, 0, 0, 0.1)"
      >
        <Flex justify="space-between" align="center" maxW="lg" mx="auto">
          <Flex gap={1} overflow="auto" flex={1}>
            {[
              "Home",
              "Leadership",
              "Membership",
              "Conferences",
              "Publications",
            ].map((item) => (
              <Link
                key={item}
                asChild
                fontSize="xs"
                fontWeight={500}
                color="gray.600"
                _dark={{ color: "gray.400" }}
                px={2}
                py={1}
                whiteSpace="nowrap"
                _hover={{ color: "red.700" }}
              >
                <NextLink
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                >
                  {item.toUpperCase()}
                </NextLink>
              </Link>
            ))}
          </Flex>
          <Button
            size="sm"
            bg="red.700"
            color="white"
            fontWeight={600}
            _hover={{ bg: "red.800" }}
            ml={2}
            flexShrink={0}
            onClick={() => router.push("/events")}
          >
            Register Now
          </Button>
        </Flex>
      </Box> */}

      {/* Spacer for fixed bottom nav on mobile */}
      {/* <Box display={{ base: "block", lg: "none" }} h="60px" /> */}
    </div>
  );
}

const stats = [
  { value: "500+", label: "Active Members" },
  { value: "20+", label: "Years of Impact" },
  { value: "150+", label: "Research Labs" },
];

const objectives = [
  {
    icon: Lightbulb,
    title: "Advance Understanding",
    description:
      "Deepening the collective knowledge of bioinformatics and computational biology through shared research.",
  },
  {
    icon: Users,
    title: "Unite Scientists",
    description:
      "Bringing together researchers from diverse backgrounds and disciplines to solve complex biological problems.",
  },
  {
    icon: Target,
    title: "Foster Collaboration",
    description:
      "Creating bridges between biological, health, and medical sectors for interdisciplinary breakthroughs.",
  },
  {
    icon: GraduationCap,
    title: "Promote Education",
    description:
      "Nurturing the next generation of computational biologists through mentorship and workshops.",
  },
  {
    icon: MessageSquare,
    title: "Inform Public",
    description:
      "Communicating the results and societal implications of current computational biology research.",
  },
  {
    icon: MapPin,
    title: "Regional Growth",
    description:
      "Developing computational biology capacity and excellence across our regional chapters.",
  },
];
