import { PageViewTracker } from "@/components/PageViewTracker";
import { Events } from "@/lib/constants";
import { DnaHelix } from "@/components/svg/DnaHelix";
import { Metadata } from "next";
import { LuBookOpen, LuFileText, LuTrendingUp } from "react-icons/lu";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Browse MCBIOS conference proceedings published in partnership with JMIR Bioinformatics and Biotechnology, and archived in BMC Bioinformatics since 2004.",
  keywords: [
    "MCBIOS publications",
    "bioinformatics conference proceedings",
    "BMC Bioinformatics",
    "JMIR Bioinformatics",
    "computational biology research",
    "MidSouth bioinformatics",
  ],
  openGraph: {
    title: "MCBIOS Publications",
    description:
      "Conference proceedings and research publications from the MidSouth Computational Biology and Bioinformatics Society, archived since 2004.",
    type: "website",
  },
  twitter: {
    title: "MCBIOS Publications",
    description:
      "Conference proceedings from MCBIOS, published in JMIR Bioinformatics and BMC Bioinformatics.",
  },
};

export default function Page() {
  return (
    <div>
      <PageViewTracker event={Events.NAV.PUBLICATIONS} />
      {/* Hero Section */}
      <section className="pt-40 pb-16 bg-slate-50 dark:bg-zinc-900 relative overflow-hidden">
        <div className="absolute -right-[80px] top-[50%] [transform:translateY(-50%)_rotate(-10deg)] opacity-3 hidden lg:block">
          <DnaHelix className="w-48 h-100" color="#800000" opacity="1" />
        </div>

        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-4xl px-4 sm:px-6 lg:px-8 relative z-[10]">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex p-3 bg-red-100 rounded-xl items-center justify-center dark:bg-red-950">
              <LuBookOpen className="shrink-0 text-red-800 size-6 dark:text-red-300" />
            </div>
            <p className="text-sm font-bold uppercase tracking-widest text-red-800 dark:text-red-300">
              Research
            </p>
          </div>
          <h1 className="font-semibold text-4xl md:text-5xl text-slate-900 dark:text-white mb-4 leading-tight">
            Publications
          </h1>
          <p className="text-lg text-slate-600 dark:text-zinc-300 leading-relaxed">
            MCBIOS society has entering a strategic partnership with{" "}
            <a
              href="https://bioinform.jmir.org"
              target="_blank"
              className="underline-offset-2 hover:underline underline"
            >
              JMIR
            </a>{" "}
            Bioinformatics and Biotechnology journal to formally designates JMIR
            Bioinformatics and Biotechnology as the official journal of MCBIOS,
            effective as of October 10, 2025. Learn more about the new
            partnership and the article publishing discount here in{" "}
            <a
              href="https://bioinform.jmir.org/announcements/625"
              target="_blank"
              className="underline-offset-2 hover:underline underline"
            >
              this press release
            </a>
            .
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-8 bg-white dark:bg-zinc-950 relative overflow-hidden">
        <div className="absolute -left-[60px] bottom-[100px] opacity-2 [transform:rotate(15deg)] hidden xl:block">
          <DnaHelix className="w-48 h-100" color="#800000" opacity="1" />
        </div>

        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-4xl px-4 sm:px-6 lg:px-8 relative z-[10]">
          <div className="flex flex-col gap-12">
            {/* About Publications */}
            <div className="p-6 md:p-8 bg-slate-50 dark:bg-zinc-800 rounded-2xl border border-slate-200 dark:border-zinc-700">
              <div className="flex items-center gap-3 mb-4">
                <LuFileText className="shrink-0 text-red-800 size-5 dark:text-red-300" />
                <h2 className="leading-tight text-lg font-bold text-slate-900 dark:text-white">
                  Conference Proceedings
                </h2>
              </div>
              <p className="text-slate-700 dark:text-zinc-300 leading-relaxed">
                Individuals whose poster or platform abstracts are accepted for
                presentation at the MCBIOS conference are eligible to submit a
                full paper to be considered for formal, peer-reviewed
                publication in the conference proceedings. Prior to the recent
                partnership with JMIR Bioinformatics and Biotechnology,
                proceedings have appeared in{" "}
                <a
                  href="http://www.biomedcentral.com/bmcbioinformatics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 hover:underline text-red-800 font-medium hover:underline dark:text-red-300"
                >
                  special issues of BMC Bioinformatics
                </a>
                .
              </p>
            </div>

            {/* Google Scholar */}
            <div className="p-6 md:p-8 bg-slate-50 dark:bg-zinc-800 rounded-2xl border border-slate-200 dark:border-zinc-700">
              <div className="flex items-center gap-3 mb-4">
                <LuTrendingUp className="shrink-0 text-red-800 size-5 dark:text-red-300" />
                <h2 className="leading-tight text-lg font-bold text-slate-900 dark:text-white">
                  MCBIOS on Google Scholar
                </h2>
              </div>
              <p className="text-slate-700 dark:text-zinc-300 leading-relaxed">
                Proceedings papers for all previous MCBIOS meetings are now
                available on Google Scholar. For a listing of the papers and
                citation metrics,{" "}
                <a
                  href="https://scholar.google.com/citations?user=UX8w0_MAAAAJ&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 hover:underline text-red-800 font-medium hover:underline dark:text-red-300"
                >
                  click here
                  {/* <Icon as={LuExternalLink} boxSize="3" ml="1" /> */}
                </a>
                .
              </p>
            </div>

            {/* Archive */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <LuBookOpen className="shrink-0 text-red-800 size-5 dark:text-red-300" />
                <h2 className="leading-tight text-lg font-bold text-slate-900 dark:text-white">
                  Archive
                </h2>
              </div>
              <p className="text-slate-600 dark:text-zinc-300 mb-6">
                Browse through past MCBIOS conference proceedings at the{" "}
                <span className="italic">BMC Bioinformatics</span> publication
                archive:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {[...publications].reverse().map((pub) => (
                  <div key={pub.year}>
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-2 hover:underline block p-4 bg-slate-50 dark:bg-zinc-800 rounded-xl border border-slate-200 dark:border-zinc-700 text-center font-bold text-red-800 dark:text-red-400 transition-all hover:bg-red-50 hover:dark:bg-red-950 hover:border-red-200 hover:dark:border-red-950 hover:[transform:translateY(-2px)] hover:shadow-sm"
                    >
                      {pub.year}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact Factors */}
            <div className="p-6 md:p-8 bg-slate-50 dark:bg-zinc-800 rounded-2xl border border-slate-200 dark:border-zinc-700">
              <div className="flex items-center gap-3 mb-4">
                <LuTrendingUp className="shrink-0 text-red-800 size-5 dark:text-red-300" />
                <h2 className="leading-tight text-lg font-bold text-slate-900 dark:text-white">
                  Impact Factors
                </h2>
              </div>
              <p className="text-slate-600 dark:text-zinc-300 mb-4">
                BMC Bioinformatics special issue journal impact factors:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {impactFactors.map((item) => (
                  <div
                    key={item.year}
                    className="flex p-4 bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-700 justify-between items-center"
                  >
                    <p className="text-slate-600 dark:text-zinc-300 font-medium">
                      {item.year}
                    </p>
                    <p className="text-red-800 dark:text-red-400 font-bold text-lg">
                      {item.factor}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const publications = [
  { year: 2004, url: "https://www.liebertpub.com/toc/dna/23/10" },
  {
    year: 2005,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/1471-2105-6-S2-S1",
  },
  {
    year: 2006,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/1471-2105-7-S2-S1",
  },
  {
    year: 2007,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/1471-2105-8-S7-S1",
  },
  {
    year: 2008,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/1471-2105-9-S9-S1",
  },
  {
    year: 2009,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/supplements/volume-10-supplement-11",
  },
  {
    year: 2010,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/1471-2105-11-S6-S1",
  },
  {
    year: 2011,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/1471-2105-12-S10-S1",
  },
  {
    year: 2012,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/1471-2105-13-S15-S1",
  },
  {
    year: 2013,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/supplements/volume-14-supplement-14",
  },
  {
    year: 2014,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/supplements/volume-15-supplement-11",
  },
  {
    year: 2015,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/supplements/volume-16-supplement-13",
  },
  {
    year: 2016,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/supplements/volume-17-supplement-13",
  },
  {
    year: 2017,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/supplements/volume-18-supplement-14",
  },
  {
    year: 2018,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-019-2618-7",
  },
  {
    year: 2019,
    url: "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-020-03580-9",
  },
];

const impactFactors = [
  { year: 2004, factor: "6.0" },
  { year: 2006, factor: "6.2" },
  { year: 2007, factor: "5.35" },
  { year: 2008, factor: "5.35" },
  { year: 2009, factor: "5.5" },
  { year: 2010, factor: "4.45" },
];
