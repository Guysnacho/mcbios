"use client";

import { ConfYears, Events, useAnalytics } from "@/lib";
import NextLink from "next/link";

const footerLinks = {
  society: {
    title: "Society",
    links: [
      { label: "Leadership", href: "/leadership" },
      { label: "Membership", href: "/membership" },
      { label: "Publications", href: "/publications" },
      { label: "Bylaws", href: "/bylaws" },
    ],
  },
  conferences: {
    title: "Conferences",
    links: [...ConfYears]
      .reverse()
      .slice(0, 8)
      .map((conf) => ({
        label: `MCBIOS ${conf.year}`,
        href: conf.url,
        external: true,
      })),
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Forms", href: "/forms" },
      { label: "Events", href: "/events" },
      { label: "Member Portal", href: "/dashboard" },
    ],
  },
  // support: {
  //   title: "Support",
  //   links: [
  //     { label: "Contact Us", href: "mailto:contact@mcbios.org" },
  //     { label: "FAQ", href: "/about#faq" },
  //     { label: "Sponsorship", href: "/about#sponsorship" },
  //   ],
  // },
};

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/midsouth-computational-biology-and-bioinformatics-society/",
    icon: (
      <svg fill="currentColor" viewBox="0 0 256 256" width="20" height="20">
        <path
          fillRule="evenodd"
          d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/Guysnacho/mcbios",
    icon: (
      <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
        <path
          fillRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
];

interface FooterLinkGroupProps {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
  analyticsEnabled?: boolean;
}

const FooterLinkGroup = ({
  title,
  links,
  analyticsEnabled,
}: FooterLinkGroupProps) => {
  const { trackEvent } = useAnalytics();

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {title}
      </p>
      <div className="flex flex-col gap-2">
        {links.map((link) => (
          <span
            key={link.label}
            onClick={() => {
              if (analyticsEnabled) {
                trackEvent(Events.NAV.CONF_YEAR, {
                  to: link.label,
                });
              }
            }}
            className="text-sm text-zinc-600 underline-offset-2 hover:text-red-800 hover:underline dark:text-zinc-400 dark:hover:text-red-400"
          >
            {link.external ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ) : (
              <NextLink href={link.href}>{link.label}</NextLink>
            )}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 border-t border-zinc-200">
      <div className="mx-auto w-full px-4 md:px-6 lg:px-8 max-w-7xl py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[2fr_repeat(3,1fr)] gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex flex-col gap-4">
              <NextLink
                href="/"
                className="underline-offset-2 hover:underline hover:no-underline"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="/images/logo.jpg"
                    alt="MCBIOS"
                    className="h-[50px] w-auto rounded-md"
                  />
                </div>
              </NextLink>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-[280px]">
                The MidSouth Computational Biology and Bioinformatics Society
                (MCBIOS) is a regional society of the International Society for
                Computational Biology.
              </p>
              <div className="flex gap-3 mt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="underline-offset-2 hover:underline p-2 rounded-md text-zinc-500 hover:text-red-800 hover:bg-zinc-100 hover:dark:text-red-400 hover:dark:bg-zinc-800 dark:text-zinc-400"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <div>
            <FooterLinkGroup {...footerLinks.society} />
          </div>
          <div>
            <FooterLinkGroup {...footerLinks.conferences} analyticsEnabled />
          </div>
          <div>
            <FooterLinkGroup {...footerLinks.resources} />
          </div>
          {/* <GridItem>
            <FooterLinkGroup {...footerLinks.support} />
          </GridItem> */}
        </div>

        {/* Bottom Bar */}
        <div className="flex mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex-col md:flex-row justify-between items-center md:items-center gap-4">
          <p className="text-sm text-zinc-500 text-center md:text-left dark:text-zinc-400">
            &copy; {currentYear} MidSouth Computational Biology and
            Bioinformatics Society. All rights reserved.
          </p>
          <p className="text-sm text-zinc-500 text-center md:text-right dark:text-zinc-400">
            Registration and member tools by{" "}
            <a
              href="https://www.conferencesuite.net"
              target="_blank"
              rel="noopener"
              className="underline-offset-2 hover:underline underline hover:text-red-800 hover:dark:text-red-400"
            >
              Conference Suite
            </a>
            , built by{" "}
            <a
              href="https://tunjiproductions.com"
              target="_blank"
              rel="noopener"
              className="underline-offset-2 hover:underline underline hover:text-red-800 hover:dark:text-red-400"
            >
              Tunji Productions
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};
