"use client";

import { Events } from "@/lib";
import { PageViewTracker } from "@/components/PageViewTracker";
import AikChoonTan from "@/public/images/leadership/Aik-Choon-Tan.jpg";
import BernieDaigle from "@/public/images/leadership/Bernie-Daigle.jpg";
import ChangSu from "@/public/images/leadership/Chang-Su.jpg";
import JinchengShen from "@/public/images/leadership/Jincheng-Shen.png";
import JonathanSheridan from "@/public/images/leadership/Jonathan-Sheridan.jpg";
import NishaPillai from "@/public/images/leadership/Nisha-Pillai.jpg";
import PelumiAbimbola from "@/public/images/leadership/Pelumi-Abimbola.jpg";
import QianqianSong from "@/public/images/leadership/Qianqian-Song.jpg";
import VinayRaj from "@/public/images/leadership/Vinay-Raj.jpg";
import XuefengWang from "@/public/images/leadership/Xuefeng-Wang.png";
import ZongliangYue from "@/public/images/leadership/Zongliang-Yue.png";
import { useState } from "react";
import { LuHistory, LuQuote, LuTrophy, LuUsers } from "react-icons/lu";

// President greeting sections
const greetingSections = [
  {
    title: "Introduction and Gratitude",
    content:
      "I am deeply honored and profoundly grateful to serve as the 20th President of the MidSouth Computational Biology and Bioinformatics Society (MCBIOS). This opportunity to lead our esteemed society is a testament to the trust and confidence you have placed in me.",
  },
  {
    title: "Embracing Growth and Diversity",
    content:
      "We are committed to expanding our reach, ensuring that scientists from all backgrounds find a home within MCBIOS. Diversity in perspective leads to diversity in solutions.",
  },
  {
    title: "Supporting Education and Mentorship",
    content:
      "Our focus remains on the students and early-career researchers who will lead this field tomorrow. We are building robust mentorship programs and training opportunities.",
  },
  {
    title: "Vision for the Future",
    content:
      "The future of bioinformatics is at the intersection of AI and precision medicine. MCBIOS will be at the forefront of this revolution in the MidSouth region.",
  },
];

export default function Page() {
  const [activeTab, setActiveTab] = useState(0);
  const [boardView, setBoardView] = useState<"current" | "past">("current");

  return (
    <div className="bg-white dark:bg-zinc-950">
      <PageViewTracker event={Events.NAV.LEADERSHIP} />
      {/* Leadership Hero */}
      <section className="pt-40 pb-20 bg-slate-50 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-700">
        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-semibold leading-tight text-6xl text-slate-900 dark:text-white mb-6">
              Our Leadership
            </h1>
            <p className="text-xl text-slate-600 dark:text-zinc-300 leading-relaxed">
              Guided by the vision of leading computational biologists and
              bioinformaticians from across the MidSouth region and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {/* Current Board Card */}
            <div className="flex bg-white dark:bg-zinc-800 p-8 rounded-3xl border border-slate-200 dark:border-zinc-700 items-start gap-4">
              <div className="flex p-3 bg-indigo-50 rounded-2xl text-indigo-600 dark:text-indigo-400 dark:bg-indigo-950">
                <LuUsers className="shrink-0 size-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">
                  Current Board
                </p>
                <p className="text-sm text-slate-500 dark:text-zinc-400">
                  {boardMembers.length} Distinguished members
                </p>
              </div>
            </div>

            {/* Past Leadership Card */}
            <div className="flex bg-white dark:bg-zinc-800 p-8 rounded-3xl border border-slate-200 dark:border-zinc-700 items-start gap-4">
              <div className="flex p-3 bg-indigo-50 rounded-2xl text-indigo-600 dark:text-indigo-400 dark:bg-indigo-950">
                <LuHistory className="shrink-0 size-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">
                  Past Leadership
                </p>
                <p className="text-sm text-slate-500 dark:text-zinc-400">
                  {pastPrez.length} Years of guidance
                </p>
              </div>
            </div>

            {/* Society Awards Card */}
            <div className="flex bg-white dark:bg-zinc-800 p-8 rounded-3xl border border-slate-200 dark:border-zinc-700 items-start gap-4">
              <div className="flex p-3 bg-indigo-50 rounded-2xl text-indigo-600 dark:text-indigo-400 dark:bg-indigo-950">
                <LuTrophy className="shrink-0 size-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">
                  Society Awards
                </p>
                <p className="text-sm text-slate-500 dark:text-zinc-400">
                  Honoring excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* President Greeting */}
      <section className="py-24 bg-[#1a1a1a] text-white overflow-hidden relative border-y border-slate-800">
        {/* Background image overlay */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none [filter:grayscale(100%)]">
          <img
            src="https://images.unsplash.com/photo-1678845530864-18a666ca9762?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-7xl px-4 sm:px-6 lg:px-8 relative z-[10]">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-20 items-center">
            {/* Left column - President photo and info */}
            <div>
              <div className="relative inline-block">
                <div className="w-72 h-96 rounded-[40px] overflow-hidden border-8 border-white/6">
                  <img
                    src={AikChoonTan.src}
                    alt="President Aik Choon Tan"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex absolute -bottom-6 -right-6 bg-[#800000] p-6 rounded-2xl shadow-2xl">
                  <LuQuote className="shrink-0 size-10 text-white" />
                </div>
              </div>
              <div className="mt-12">
                <h3 className="font-semibold leading-tight text-3xl tracking-tight">
                  Aik Choon Tan, Ph.D.
                </h3>
                <p className="text-red-500 uppercase tracking-widest text-xs mt-2">
                  MCBIOS President (2024-2025)
                </p>
                <div className="flex flex-col mt-6 gap-1 text-slate-400 text-sm font-medium">
                  <p>Professor | Senior Director of Data Science</p>
                  <p>Huntsman Cancer Institute</p>
                  <p>University of Utah</p>
                </div>
              </div>
            </div>

            {/* Right column - Greeting content */}
            <div>
              <h2 className="font-semibold text-5xl mb-10 tracking-tight leading-tight">
                Greetings from the{" "}
                <span className="text-[#800000]">President</span>
              </h2>

              <div className="flex flex-col gap-6">
                {greetingSections.map((section, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`p-8 rounded-[32px] transition-all cursor-pointer border-2 hover:bg-white/6 ${activeTab === idx ? "border-[#800000]" : "border-transparent"} ${activeTab === idx ? "bg-white/6" : "bg-transparent"}`}
                  >
                    <h4
                      className={`font-semibold leading-tight text-xl mb-4 uppercase tracking-wider ${activeTab === idx ? "text-white" : "text-slate-500 dark:text-zinc-400"}`}
                    >
                      {section.title}
                    </h4>
                    {activeTab === idx && (
                      <p className="text-slate-300 leading-relaxed font-medium text-lg">
                        {section.content}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Board Members */}
      <section className="py-24 bg-slate-50 dark:bg-zinc-900">
        <div className="mx-auto w-full md:px-6 lg:px-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <p className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-4 dark:text-indigo-400">
                Leadership
              </p>
              <h3 className="leading-tight text-4xl font-bold text-slate-900 dark:text-white mb-6">
                Board of Directors
              </h3>
              <p className="text-lg text-slate-600 dark:text-zinc-300">
                Our leadership team comprises distinguished researchers and
                educators dedicated to steering the society towards excellence
                in computational biology.
              </p>
            </div>
            <div className="flex gap-2 p-1 bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-slate-200 dark:border-zinc-700">
              <button
                type="button"
                onClick={() => setBoardView("current")}
                aria-pressed={boardView === "current"}
                className={`btn px-4 py-2 rounded-lg font-bold text-sm border-0 ${boardView === "current" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "bg-transparent text-zinc-800 dark:text-white"}`}
              >
                Current Board
              </button>
              <button
                type="button"
                onClick={() => setBoardView("past")}
                aria-pressed={boardView === "past"}
                className={`btn px-4 py-2 rounded-lg font-bold text-sm border-0 ${boardView === "past" ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "bg-transparent text-zinc-800 dark:text-white"}`}
              >
                Past Presidents
              </button>
            </div>
          </div>

          {boardView === "current" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {boardMembers.map((member, index) => (
                <div
                  key={index}
                  role="group"
                  className="group bg-white dark:bg-zinc-800 p-6 rounded-3xl border border-slate-200 dark:border-zinc-700 transition-all hover:border-indigo-600"
                >
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-16 h-16 rounded-2xl object-cover mb-6"
                    />
                  ) : (
                    <div className="flex w-16 h-16 rounded-2xl bg-slate-100 dark:bg-zinc-700 mb-6 items-center justify-center transition-all group-hover:bg-indigo-50">
                      <p className="text-xl font-bold text-slate-400 group-hover:text-indigo-600 transition-all">
                        {member.name[0]}
                      </p>
                    </div>
                  )}
                  <h4 className="leading-tight text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 transition-all">
                    {member.name}
                  </h4>
                  <p className="text-indigo-600 text-sm font-semibold mb-2 dark:text-indigo-400">
                    {member.title}
                  </p>
                  {member.department && (
                    <p className="text-slate-500 dark:text-zinc-400 text-xs mb-1">
                      {member.department}
                    </p>
                  )}
                  <p className="text-slate-500 dark:text-zinc-400 text-xs mb-6">
                    {member.affiliation}
                  </p>

                  {/* <Flex pt="6" borderTopWidth="1px" borderColor="slate.100" align="center" gap="3">
                    <Box
                      as="button"
                      color="slate.400"
                      _hover={{ color: "indigo.600" }}
                      transition="all 0.2s"
                    >
                      <Icon boxSize="4">
                        <LuLinkedin />
                      </Icon>
                    </Box>
                    <Box
                      as="button"
                      color="slate.400"
                      _hover={{ color: "indigo.600" }}
                      transition="all 0.2s"
                    >
                      <Icon boxSize="4">
                        <LuMail />
                      </Icon>
                    </Box>
                  </Flex> */}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pastPrez.map((member, index) => (
                <div
                  key={index}
                  role="group"
                  className="group bg-white dark:bg-zinc-800 p-6 rounded-3xl border border-slate-200 dark:border-zinc-700 transition-all hover:border-indigo-600"
                >
                  <div className="flex w-16 h-16 rounded-2xl bg-slate-100 mb-6 items-center justify-center transition-all group-hover:bg-indigo-50 dark:bg-zinc-800">
                    <p className="text-xl font-bold text-slate-400 group-hover:text-indigo-600 transition-all">
                      #{pastPrez.length - index}
                    </p>
                  </div>
                  <h4 className="leading-tight text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 transition-all">
                    {member.name}
                  </h4>
                  <p className="text-indigo-600 text-sm font-semibold mb-2 dark:text-indigo-400">
                    {member.title}
                  </p>
                  {member.department && (
                    <p className="text-slate-500 dark:text-zinc-400 text-xs mb-1">
                      {member.department}
                    </p>
                  )}
                  <p className="text-slate-500 dark:text-zinc-400 text-xs mb-6">
                    {member.affiliation}
                  </p>

                  {/* <Flex pt="6" borderTopWidth="1px" borderColor="slate.100" align="center" gap="3">
                    <Box
                      as="button"
                      color="slate.400"
                      _hover={{ color: "indigo.600" }}
                      transition="all 0.2s"
                    >
                      <Icon boxSize="4">
                        <LuLinkedin />
                      </Icon>
                    </Box>
                    <Box
                      as="button"
                      color="slate.400"
                      _hover={{ color: "indigo.600" }}
                      transition="all 0.2s"
                    >
                      <Icon boxSize="4">
                        <LuMail />
                      </Icon>
                    </Box>
                  </Flex> */}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

const boardMembers = [
  {
    name: "Aik Choon Tan, Ph.D.",
    image: AikChoonTan.src,
    title: "Professor | Senior Director of Data Science",
    department: "Department of Oncological Sciences",
    affiliation: "University of Utah School of Medicine",
  },
  {
    name: "Jincheng Shen, Ph.D",
    image: JinchengShen.src,
    title: "Assistant Professor",
    department: "Division of Biostatistics",
    affiliation: "University of Utah",
  },
  {
    name: "Qianqian Song, Ph.D.",
    image: QianqianSong.src,
    title: "Assistant professor | Director of Translational Bioinformatics",
    department: "Health Outcomes & Biomedical Informatics",
    affiliation: "University of Florida",
  },
  {
    name: "Xuefeng Wang, Ph.D.",
    image: XuefengWang.src,
    title: "Chair & Professor",
    department: "Department of Biostatistics and Bioinformatics",
    affiliation: "Moffitt Cancer Center",
  },
  {
    name: "Pelumi Abimbola",
    image: PelumiAbimbola.src,
    title: "Student",
    affiliation: "Mississippi State University",
  },
  {
    name: "Bernie J. Daigle, Jr., Ph.D.",
    image: BernieDaigle.src,
    title: "Associate Professor",
    department: "Department of Biological Sciences, Computer Science",
    affiliation: "University of Memphis",
  },
  {
    name: "Nisha Pillai, Ph.D.",
    image: NishaPillai.src,
    title: "Research Scientist",
    department: "Department of Computer Science, Engineering",
    affiliation: "Mississippi State University",
  },
  {
    name: "Vinay Raj, Ph.D.",
    image: VinayRaj.src,
    title: "Assistant professor",
    department: "Department of Biology",
    affiliation: "University of Arkansas at Pine Bluff",
  },
  {
    name: "Jonathan Sheridan",
    image: JonathanSheridan.src,
    title: "Board Member",
    affiliation: "University of Mississippi",
  },
  {
    name: "Chang Su, Ph.D.",
    image: ChangSu.src,
    title: "Assistant Professor",
    department: "Department of Biostatistics and Bioinformatics",
    affiliation: "Emory University",
  },
  {
    name: "Zongliang Yue, Ph.D.",
    image: ZongliangYue.src,
    title: "Assistant Research Professor",
    department: "Health Outcomes Research and Policy",
    affiliation: "Auburn University",
  },
];

const pastPrez = [
  {
    name: 'Zhaohui "Steve" Qin, Ph.D.',
    title: "Professor",
    department: "Department of Biostatistics, Bioinformatics",
    affiliation: "Emory University",
  },
  {
    name: "Inimary Toby, Ph.D.",
    title: "Assistant Professor",
    department:
      "Department of Biology, Community Assistance Research-affiliated Faculty",
    affiliation: "University of Dallas",
  },
  {
    name: "Jake Chen, Ph.D.",
    title: "Chief Bioinformatics Officer",
    department: "Chief Bioinformatics Officer, Professor of Genetics",
    affiliation: "Emory University",
  },
  {
    name: "Inimary Toby, Ph.D.",
    title: "Assistant Professor",
    department:
      "Department of Biology, Community Assistance Research-affiliated Faculty",
    affiliation: "University of Dallas",
  },
  {
    name: "Weida Tong, Ph.D.",
    title: "Division Director",
    department: "Bioinformatics & Biostatistics",
    affiliation: "NCTR FDA",
  },
  {
    name: "Ramin Homayouni, Ph.D.",
    title: "Director of Bioinformatics",
    department: "Biology, Bioinformatics",
    affiliation: "University of Memphis",
  },
  {
    name: "Bindu Nanduri, Ph.D.",
    title: "Associate Professor",
    department: "College of Veterinary Medicine",
    affiliation: "Mississippi State University",
  },
  {
    name: "Cesar M. Compadre, Ph.D.",
    title: "Professor",
    department: "Medical Sciences",
    affiliation: "University of Arkansas",
  },
  {
    name: "Chaoyang (Joe) Zhang, Ph.D.",
    title: "Professor",
    affiliation: "University of Southern Mississippi",
  },
  {
    name: "Andy D. Perkins, Ph.D.",
    title: "Associate Professor",
    department: "Department of Computer Science and Engineering",
    affiliation: "Mississippi State University",
  },
  {
    name: "Ed Perkins, Ph.D.",
    title: "Senior Research Scientist",
    department: "Engineer Research and Development Center",
    affiliation: "US Army Corps of Engineers",
  },
  {
    name: "Doris M. Kupfer, Ph.D.",
    title: "Research Scientist",
    department: "Functional Genomics Civil Aerospace Medical Institute",
    affiliation: "FAA",
  },
  {
    name: "Ulisses Braga-Neto, Ph.D.",
    title: "Assistant Professor",
    department: "Department of Electrical and Computer Engineering",
    affiliation: "Texas A&M University",
  },
  {
    name: "Daniel Berleant, Ph.D.",
    title: "Assistant Professor",
    department: "Department of Information Science",
    affiliation: "University Arkansas at Little Rock",
  },
  {
    name: "Dawn Wilkins Ph.D.",
    title: "Associate Professor",
    department: "Department of Computer and Information Science",
    affiliation: "University of Mississippi",
  },
  {
    name: "Jonathan Wren, Ph.D.",
    title: "Assistant Member",
    affiliation:
      "Arthritis & Immunology Department Oklahoma Medical Research Foundation",
  },
  {
    name: "Stephen Winters-Hilt, Ph.D.",
    title: "PhD Candidate",
    department: "Department of Computer Science",
    affiliation: "University of New Orleans",
  },
  {
    name: "William Slikker, Jr., Ph.D.",
    title: "Director",
    affiliation: "U.S. Food and Drug Administration",
  },
  {
    name: "Steven F. Jennings, Ph.D.",
    title: "Professor",
    department: "Department of Information Science",
    affiliation: "University Arkansas at Little Rock",
  },
];
