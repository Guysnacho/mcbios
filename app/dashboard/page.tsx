"use client";

import { AdminPanel } from "@/components/dashboard/admin/AdminPanel";
import { PageViewTracker } from "@/components/PageViewTracker";
import { Events } from "@/lib/constants";
import { MemberContent } from "@/components/dashboard/admin/MemberContent";
import { PaymentHandler } from "@/components/dashboard/PaymentHandler";
import { RegistrationPicker } from "@/components/RegistrationPicker";
import { emptySelection, hasSelection, type Selection } from "@/lib/catalog";
import {
  fetchCatalog,
  registrationPhase,
  useRegistrationCatalog,
  useRegistrationStatus,
} from "@/lib/registration";
import { toaster } from "@/components/ui/toaster";
import { Avatar } from "@/components/ui/avatar";
import {
  DrawerRoot,
  DrawerContent,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { authFetcher } from "@/lib";
import { useUserStore, UserStore } from "@/lib/store/userStore";
import useStore from "@/lib/store/useStore";
import { createClient } from "@/lib/supabase/client";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  Heading,
  Icon,
  Link,
  Stack,
  Text,
} from "@chakra-ui/react";
import Head from "next/head";
import { ChevronLeft, Menu, Shield, User, Video } from "lucide-react";
import { useState } from "react";
import useSWR from "swr";

type DashboardSection = "admin" | "content" | "profile";

/**
 * The badge next to a name: an admin is "Admin" (access); everyone else shows what they registered as (their
 * tier, an organizer's own word), or "Member" before they have.
 */
function badgeFor(user: { access?: string | null; registration?: { tierName: string | null } | null } | undefined | null) {
  if (user?.access === "admin") return { label: "Admin", color: "purple" };
  if (user?.registration?.tierName) return { label: user.registration.tierName, color: "blue" };
  return { label: "Member", color: "gray" };
}

export default function Page() {
  const client = createClient();
  const store = useStore(useUserStore, (store) => store);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data, error } = useSWR("/auth/user", () => authFetcher(client), {
    onSuccess(data) {
      store?.setId(data.user!.user_id);
      store?.setAccess(data.user!.access);
    },
  });

  const isAdmin = data?.user?.access === "admin";
  // Registered for the upcoming conference (payment inside the org's window)
  const isRegistered = !!data?.user?.paidThisCycle;
  // Conference recordings stay available to anyone who has ever registered
  const isPaid = !!data?.user?.everRegistered;

  const defaultSection: DashboardSection = isAdmin ? "admin" : "profile";
  const [activeSection, setActiveSection] = useState<DashboardSection>();

  const section = activeSection ?? defaultSection;

  const navItems: {
    key: DashboardSection;
    label: string;
    icon: typeof Shield;
    show: boolean;
  }[] = [
    { key: "admin", label: "Admin", icon: Shield, show: isAdmin },
    {
      key: "content",
      label: "Conference Content",
      icon: Video,
      show: isPaid,
    },
    { key: "profile", label: "Profile", icon: User, show: true },
  ];

  const visibleNavItems = navItems.filter((item) => item.show);

  const handleNavClick = (key: DashboardSection) => {
    setActiveSection(key);
    setDrawerOpen(false);
  };

  const sidebarContent = (
    <Stack gap="6">
      {/* User card */}
      <Box p="4" rounded="xl" bg={{ base: "gray.50", _dark: "gray.800" }}>
        <Flex align="center" gap="3">
          <Avatar
            name={
              data?.user ? `${data.user.fname} ${data.user.lname}` : undefined
            }
            src="https://api.dicebear.com/9.x/thumbs/png?seed=Lily&size=75"
            size="lg"
          />
          <Box overflow="hidden">
            <Text
              fontWeight="bold"
              fontSize="sm"
              color={{ base: "gray.900", _dark: "white" }}
              truncate
            >
              {data?.user
                ? `${data.user.fname} ${data.user.lname}`
                : "Loading..."}
            </Text>
            {data?.user && (
              <Badge
                colorPalette={badgeFor(data.user).color}
                size="sm"
                mt="1"
              >
                {badgeFor(data.user).label}
              </Badge>
            )}
          </Box>
        </Flex>
      </Box>

      {/* Navigation */}
      <Stack gap="1">
        {visibleNavItems.map((item) => {
          const isActive = section === item.key;
          return (
            <Box
              as="button"
              key={item.key}
              onClick={() => handleNavClick(item.key)}
              display="flex"
              alignItems="center"
              gap="3"
              w="full"
              px="3"
              py="2.5"
              rounded="lg"
              fontSize="sm"
              fontWeight="medium"
              transition="all 0.15s"
              bg={
                isActive
                  ? { base: "blue.50", _dark: "blue.950" }
                  : "transparent"
              }
              color={
                isActive
                  ? { base: "blue.700", _dark: "blue.300" }
                  : { base: "gray.600", _dark: "gray.400" }
              }
              _hover={
                isActive
                  ? undefined
                  : { bg: { base: "gray.100", _dark: "gray.800" } }
              }
              textAlign="left"
            >
              <Icon boxSize="5">
                <item.icon />
              </Icon>
              {item.label}
            </Box>
          );
        })}
      </Stack>
    </Stack>
  );

  return (
    <>
      <PageViewTracker event={Events.NAV.DASHBOARD} />
      <Head>
        <title>Dashboard</title>
        <meta content="Dashboard | MidSouth Computational Biology and Bioinformatics Society" />
      </Head>

      <Container maxW="7xl" py="6" px={{ base: "4", lg: "8" }}>
        {error && (
          <Flex justify="center" py="8">
            <Box textAlign="center" maxW="md">
              <Heading
                as="h5"
                fontSize="lg"
                fontWeight="semibold"
                color={{ base: "gray.900", _dark: "white" }}
                mb="4"
              >
                We ran into an issue
              </Heading>
              <Text color={{ base: "gray.600", _dark: "gray.300" }}>
                There was an error fetching your account information. If an
                issue persists, please reach out to{" "}
                <Link
                  href="mailto:team@tunjiproductions.com"
                  color="blue.600"
                  _dark={{ color: "blue.400" }}
                  textDecoration="underline"
                >
                  team@tunjiproductions.com
                </Link>
                .
              </Text>
            </Box>
          </Flex>
        )}

        {!error && (
          <Flex gap="8" display={{ base: "none", lg: "flex" }}>
            {/* Desktop Sidebar */}
            <Box
              w="250px"
              flexShrink={0}
              position="sticky"
              top="24"
              alignSelf="flex-start"
            >
              {sidebarContent}
            </Box>

            {/* Desktop Content */}
            <Box flex="1" minW="0">
              <DashboardContent
                section={section}
                client={client}
                data={data}
                store={store}
              />
            </Box>
          </Flex>
        )}

        {/* Mobile Layout */}
        {!error && (
          <Box display={{ base: "block", lg: "none" }}>
            {/* Mobile header */}
            <Flex align="center" justify="space-between" mb="6">
              <Flex align="center" gap="3">
                <Avatar
                  name={
                    data?.user
                      ? `${data.user.fname} ${data.user.lname}`
                      : undefined
                  }
                  src="https://api.dicebear.com/9.x/thumbs/png?seed=Lily&size=75"
                  size="sm"
                />
                <Box>
                  <Text
                    fontWeight="bold"
                    fontSize="sm"
                    color={{ base: "gray.900", _dark: "white" }}
                  >
                    {data?.user
                      ? `${data.user.fname} ${data.user.lname}`
                      : "Loading..."}
                  </Text>
                  {data?.user && (
                    <Badge
                      colorPalette={badgeFor(data.user).color}
                      size="sm"
                    >
                      {badgeFor(data.user).label}
                    </Badge>
                  )}
                </Box>
              </Flex>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation"
              >
                <Icon boxSize="5">
                  <Menu />
                </Icon>
              </Button>
            </Flex>

            {/* Mobile Drawer */}
            <DrawerRoot
              open={drawerOpen}
              onOpenChange={(e) => setDrawerOpen(e.open)}
              placement="start"
            >
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Navigation</DrawerTitle>
                </DrawerHeader>
                <DrawerBody>{sidebarContent}</DrawerBody>
                <DrawerCloseTrigger />
              </DrawerContent>
            </DrawerRoot>

            {/* Mobile Content */}
            <DashboardContent
              section={section}
              client={client}
              data={data}
              store={store}
            />
          </Box>
        )}
      </Container>
    </>
  );
}

function DashboardContent({
  section,
  client,
  data,
  store,
}: {
  section: DashboardSection;
  client: ReturnType<typeof createClient>;
  data: Awaited<ReturnType<typeof authFetcher>> | undefined;
  store: UserStore | undefined;
}) {
  // What is on sale, and whether registration is open, come from the suite
  const {
    data: catalog,
    isLoading: catalogLoading,
    mutate: mutateCatalog,
  } = useRegistrationCatalog();
  const registration = useRegistrationStatus();
  const phase = registrationPhase(catalog);
  const [selection, setSelection] = useState<Selection>(emptySelection());
  const [paying, setPaying] = useState(false);

  return (
    <>
      {section === "admin" && data?.user?.access === "admin" && (
        <AdminPanel client={client} />
      )}

      {section === "content" && data?.user?.everRegistered && (
        <MemberContent videos={data?.videos} />
      )}

      {section === "profile" && (
        <Stack gap="6" py="4">
          {/* Profile Card */}
          <Card.Root
            variant="outline"
            borderColor={{ base: "gray.200", _dark: "gray.700" }}
          >
            <Card.Body>
              <Flex align="center" gap="4">
                <Avatar
                  name={
                    data?.user
                      ? `${data.user.fname} ${data.user.lname}`
                      : undefined
                  }
                  src="https://api.dicebear.com/9.x/thumbs/png?seed=Lily&size=75"
                  size="xl"
                />
                <Box>
                  <Heading
                    fontSize="xl"
                    fontWeight="bold"
                    color={{ base: "gray.900", _dark: "white" }}
                  >
                    {data?.user?.fname} {data?.user?.lname}
                  </Heading>
                  <Text
                    fontSize="sm"
                    color={{ base: "gray.500", _dark: "gray.400" }}
                    mb="2"
                  >
                    {data?.user?.email}
                  </Text>
                  <Badge
                    colorPalette={badgeFor(data?.user).color}
                    size="md"
                  >
                    MCBIOS {badgeFor(data?.user).label}
                  </Badge>
                </Box>
              </Flex>
            </Card.Body>
          </Card.Root>

          {/* Registration / Payment Section */}
          {(!data?.user || !data.user.paidThisCycle) && (
            <Stack gap="6">
              <Card.Root
                variant="outline"
                borderColor={{ base: "gray.200", _dark: "gray.700" }}
              >
                <Card.Header>
                  <Card.Title
                    fontSize="lg"
                    color={{ base: "gray.900", _dark: "white" }}
                  >
                    Welcome to MCBIOS Registration!
                  </Card.Title>
                </Card.Header>
                <Card.Body>
                  <Stack gap="6">

                    <Text
                      color={{ base: "gray.600", _dark: "gray.300" }}
                      lineHeight="relaxed"
                      fontSize="sm"
                    >
                      If you haven&apos;t already, please pay your registration
                      fees to finish MCBIOS onboarding. Registration fees
                      include access to all scientific sessions, meals,
                      receptions, banquet, and 1 year of MCBIOS membership.
                      Membership gives you access to past conference recordings,
                      upcoming elections, and more!
                    </Text>
                  </Stack>
                </Card.Body>
              </Card.Root>

              {/* What to register for */}
              <Card.Root
                variant="outline"
                borderColor={{ base: "gray.200", _dark: "gray.700" }}
              >
                <Card.Header>
                  <Card.Title
                    fontSize="md"
                    color={{ base: "gray.900", _dark: "white" }}
                  >
                    Choose your registration
                  </Card.Title>
                </Card.Header>
                <Card.Body>
                  <Flex direction="column" gap="4">
                    {catalogLoading && <Text role="status">Loading registration options...</Text>}
                    {catalog && phase.kind === "open" && !paying && (
                      <>
                        <RegistrationPicker
                          catalog={catalog}
                          selection={selection}
                          onChange={setSelection}
                          onApplyCode={async (code) => {
                            const next = await fetchCatalog(code);
                            await mutateCatalog(next, { revalidate: false });
                            return next.codeValid === true;
                          }}
                        />
                        <Button
                          colorPalette="green"
                          alignSelf="flex-start"
                          disabled={!selection.tierOfferId}
                          onClick={() => setPaying(true)}
                        >
                          Continue to payment
                        </Button>
                      </>
                    )}
                    {registration.open === false && (
                      <Text fontSize="sm" color={{ base: "gray.700", _dark: "gray.300" }} role="status">
                        {registration.label}. You will be able to pay here once
                        registration opens.
                      </Text>
                    )}
                    {paying && catalog && hasSelection(selection) && data?.user ? (
                      <>
                        <Button
                          variant="outline"
                          onClick={() => setPaying(false)}
                          alignSelf="flex-start"
                        >
                          <ChevronLeft />
                          Change my choice
                        </Button>
                        <PaymentHandler
                          catalog={catalog}
                          selection={selection}
                          email={data.user.email!}
                          fname={data.user.fname}
                          lname={data.user.lname}
                          institution={data.user.institution ?? undefined}
                        />
                      </>
                    ) : undefined}
                  </Flex>
                </Card.Body>
              </Card.Root>
            </Stack>
          )}
        </Stack>
      )}
    </>
  );
}
