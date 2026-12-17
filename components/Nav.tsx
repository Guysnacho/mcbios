"use client";

import { Popover } from "@ark-ui/react/popover";
import { Dialog } from "@ark-ui/react/dialog";
import { Menu } from "@ark-ui/react/menu";
import { Portal } from "@ark-ui/react/portal";
import { ColorModeButton } from "./ColorModeButton";
import { UserAvatar } from "./UserAvatar";
import { ConfYears, Events, useAnalytics } from "@/lib";
import useStore from "@/lib/store/useStore";
import { useUserStore } from "@/lib/store/userStore";
import { useAuth } from "@conferencesuite/react";
import { ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import AuthListener from "./AuthListener";

const NAV_ITEMS: Array<NavItem> = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Leadership",
    href: "/leadership",
  },
  {
    label: "Membership",
    href: "/membership",
  },
  {
    label: "Events",
    href: "/events",
  },
  {
    label: "Conferences",
    children: [...ConfYears].reverse().map((conference) => ({
      label: "MCBIOS " + conference.year,
      href: conference.url,
    })),
  },
  {
    label: "Publications",
    href: "/publications",
  },
];

interface NavItem {
  label: string;
  subLabel?: string;
  children?: Array<NavItem>;
  href?: string;
}

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const auth = useAuth();
  const router = useRouter();
  const path = usePathname();
  const store = useStore(useUserStore, (store) => store);
  const { trackEvent } = useAnalytics();

  const handleLogout = () => {
    auth.signOut().finally(() => {
      store?.setId();
      router.push("/");
    });
  };

  const handleOpen = (isSignUp: boolean) => {
    if (store?.id) {
      router.push("/dashboard");
    } else {
      auth.open(isSignUp ? "signup" : "signin");
    }
  };

  const isActive = (href?: string) => {
    if (!href || !path) return false;
    if (href === "/") return path === "/";
    return path.startsWith(href);
  };

  return (
    <nav className="sticky top-0 z-[1000] bg-white dark:bg-zinc-900">
      <AuthListener />

      {/* Main Nav Bar */}
      <div className="mx-auto w-full px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex min-h-[70px] py-3 items-center justify-between">
          {/* Logo */}
          <NextLink
            href="/"
            className="underline-offset-2 hover:underline font-bold text-xl text-zinc-900 dark:text-white hover:no-underline"
          >
            <div className="flex items-center gap-2">
              <img
                src="/images/logo.jpg"
                alt="MCBIOS"
                className="h-[40px] w-auto rounded-md"
              />
            </div>
          </NextLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((navItem) => (
              <div key={navItem.label}>
                {navItem.children ? (
                  <Popover.Root positioning={{ placement: "bottom-start" }}>
                    <Popover.Trigger asChild>
                      <button
                        type="button"
                        className={`btn btn-ghost btn-sm font-medium hover:bg-zinc-100 hover:dark:bg-zinc-800 ${isActive(navItem.href) ? "text-red-800 dark:text-red-300" : "text-zinc-700 dark:text-zinc-300"} ${isActive(navItem.href) ? "dark:text-red-400" : "dark:text-zinc-200"}`}
                      >
                        {navItem.label}
                        <ChevronDown className="shrink-0 size-4 ml-1" />
                      </button>
                    </Popover.Trigger>
                    <Popover.Positioner>
                      <Popover.Content className="bg-white dark:bg-zinc-800 dark:border-zinc-700 rounded-lg shadow-lg border border-zinc-200 p-2 min-w-[200px]">
                        <div className="flex flex-col gap-1">
                          {navItem.children.map((child) => (
                            <a
                              key={child.label}
                              onClick={() =>
                                trackEvent(Events.NAV.CONF_YEAR, {
                                  to: child.label,
                                })
                              }
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline-offset-2 hover:underline block px-3 py-2 rounded-md text-sm text-zinc-700 dark:text-zinc-200 hover:bg-red-50 hover:text-red-800 hover:no-underline hover:dark:bg-red-950 hover:dark:text-red-200"
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      </Popover.Content>
                    </Popover.Positioner>
                  </Popover.Root>
                ) : (
                  <NextLink
                    href={navItem.href ?? "#"}
                    aria-current={isActive(navItem.href) ? "page" : undefined}
                    className={`btn btn-ghost btn-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 ${isActive(navItem.href) ? "font-semibold text-red-800 dark:text-red-400" : "font-medium text-zinc-700 dark:text-zinc-200"}`}
                  >
                    {navItem.label}
                  </NextLink>
                )}
              </div>
            ))}

            {/* Color Mode Toggle */}
            <ColorModeButton className="ml-2" />

            {/* User Menu */}
            {store && store.id ? (
              <Menu.Root>
                <Menu.Trigger
                  aria-label="Account menu"
                  className="btn btn-ghost btn-circle ml-2"
                >
                  <UserAvatar size="sm" />
                </Menu.Trigger>
                <Portal>
                  <Menu.Positioner>
                    <Menu.Content className="z-[1100] min-w-40 rounded-md border border-zinc-200 bg-white p-1 text-sm shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
                      <Menu.Item value="dashboard" asChild>
                        <NextLink
                          href="/dashboard"
                          className="block rounded-sm px-3 py-2 data-highlighted:bg-zinc-100 dark:data-highlighted:bg-zinc-800"
                        >
                          Dashboard
                        </NextLink>
                      </Menu.Item>
                      <Menu.Item
                        value="logout"
                        onSelect={handleLogout}
                        className="cursor-pointer rounded-sm px-3 py-2 data-highlighted:bg-zinc-100 dark:data-highlighted:bg-zinc-800"
                      >
                        Log Out
                      </Menu.Item>
                    </Menu.Content>
                  </Menu.Positioner>
                </Portal>
              </Menu.Root>
            ) : (
              <div className="flex">
                <button
                  type="button"
                  onClick={() => handleOpen(false)}
                  className="btn btn-sm ml-4 bg-red-800 text-white font-semibold hover:bg-red-950"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => handleOpen(true)}
                  className="btn btn-sm ml-4 bg-red-800 text-white font-semibold hover:bg-red-950"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open Navigation"
            className="btn btn-ghost btn-square flex lg:hidden text-zinc-700 dark:text-zinc-200"
          >
            <MenuIcon size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Dialog.Root
        open={isOpen}
        onOpenChange={(e) => setIsOpen(e.open)}
        lazyMount
        unmountOnExit
      >
        <Portal>
          <Dialog.Positioner className="fixed inset-0 z-[1100]">
            <Dialog.Content className="flex h-full w-full flex-col overflow-y-auto bg-white dark:bg-zinc-900">
              <div className="flex w-full items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-700">
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                <img
                  src="/images/logo.jpg"
                  alt="MCBIOS"
                  className="h-[40px] w-auto rounded-md"
                />
                <Dialog.CloseTrigger
                  aria-label="Close menu"
                  className="btn btn-ghost btn-square"
                >
                  <X size={24} />
                </Dialog.CloseTrigger>
              </div>
              <div className="flex flex-col">
                {NAV_ITEMS.map((navItem) => (
                  <MobileNavItem
                    key={navItem.label}
                    {...navItem}
                    isActive={isActive(navItem.href)}
                    onClose={() => setIsOpen(false)}
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-3 p-4">
                <div className="flex justify-center">
                  <ColorModeButton />
                </div>
                {(store?.id
                  ? [
                      {
                        label: "Dashboard",
                        run: () => router.push("/dashboard"),
                      },
                      {
                        label: "Log Out",
                        run: handleLogout,
                        tone: "text-red-600 dark:text-red-400",
                      },
                    ]
                  : [
                      { label: "Sign In", run: () => handleOpen(false) },
                      { label: "Sign Up", run: () => handleOpen(true) },
                    ]
                ).map((action) => (
                  <button
                    key={action.label}
                    type="button"
                    className={`btn btn-ghost btn-lg w-full ${"tone" in action ? action.tone : ""}`}
                    onClick={() => {
                      setIsOpen(false);
                      action.run();
                    }}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </nav>
  );
}

interface MobileNavItemProps extends NavItem {
  isActive: boolean;
  onClose: () => void;
}

const MobileNavItem = ({
  label,
  children,
  href,
  isActive,
  onClose,
}: MobileNavItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const router = useRouter();
  const { trackEvent } = useAnalytics();

  if (children) {
    return (
      <div>
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(!isExpanded)}
          className={`flex w-full px-6 py-4 justify-between items-center dark:border-zinc-800 hover:bg-zinc-50 hover:dark:bg-zinc-800 border-b border-zinc-100 ${isExpanded ? "bg-zinc-50 dark:bg-zinc-950" : "bg-transparent"} ${isExpanded ? "dark:bg-zinc-800" : "dark:bg-transparent"}`}
        >
          <p className="font-semibold text-base uppercase tracking-wide text-zinc-800 dark:text-zinc-100">
            {label}
          </p>
          <ChevronDown
            className={`shrink-0 size-5 text-zinc-500 transition-transform dark:text-zinc-400 ${isExpanded ? "[transform:rotate(180deg)]" : "[transform:rotate(0deg)]"}`}
          />
        </button>
        {isExpanded && (
          <div className="flex flex-col gap-0 bg-zinc-50 dark:bg-zinc-800 pl-6">
            {children.map((child) => (
              <a
                key={child.label}
                onClick={() =>
                  trackEvent(Events.NAV.CONF_YEAR, {
                    to: child.label,
                  })
                }
                href={child.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-2 hover:underline block px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300 dark:border-zinc-700 hover:text-red-800 hover:dark:text-red-400 border-b border-zinc-100"
              >
                {child.label}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        onClose();
        if (href) router.push(href);
      }}
      className={`flex w-full px-6 py-4 justify-start items-center dark:border-zinc-800 hover:bg-zinc-50 hover:dark:bg-zinc-800 border-b border-zinc-100 ${isActive ? "bg-red-50 dark:bg-red-950" : "bg-transparent"} ${isActive ? "dark:bg-red-950" : "dark:bg-transparent"}`}
    >
      <p
        className={`font-semibold text-base uppercase tracking-wide ${isActive ? "text-red-800 dark:text-red-300" : "text-zinc-800 dark:text-zinc-200"} ${isActive ? "dark:text-red-400" : "dark:text-zinc-100"}`}
      >
        {label}
      </p>
    </button>
  );
};
