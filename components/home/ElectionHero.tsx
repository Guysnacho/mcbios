import NextLink from "next/link";
import ElectionNominee, { ElectionProps } from "./ElectionNominee";

// Nominee info
const nominees: ElectionProps[] = [
  {
    avatar: "/images/leadership/Aik-Choon-Tan.jpg",
    name: "Dr. Aik Choon Tan",
    isPrez: true,
    recording:
      "https://drive.google.com/file/d/1RnGVmTZSE-FN8J8xwEakJSEyfYqbk6LW/preview",
    plans: [
      "Mentoring and Career Development: Dr. Tan plans to establish an Education sub-committee within MCBIOS to support the career growth of junior faculty, post-docs, and graduate students by recruiting diverse mentors and providing career development feedback.",
      "National Membership Expansion: He aims to broaden MCBIOS's reach beyond the traditional Mid-South region by increasing membership across the USA, leveraging recent conference trends to attract a wider audience.",
      "Conference Leadership: Dr. Tan intends to capitalize on the success of recent MCBIOS conferences by bringing the 2025 conference to Salt Lake City, Utah, to enhance regional engagement and showcase national expertise.",
    ],
    overview: [
      {
        heading: "Scientific Leadership",
        content:
          "Dr. Aik Choon Tan has advanced the field of cancer bioinformatics through his role as Senior Director of Data Science at the Huntsman Cancer Institute and his development of computational methods for cancer data analysis. He has also mentored numerous junior researchers and published over 220 peer-reviewed papers.",
      },
      {
        heading: "MCBIOS Involvement",
        content:
          "Dr. Tan has been an active MCBIOS Board member since 2021, organizing webinars, co-chairing workshops, and contributing to conference committees, including his current role as Program Chair for MCBIOS 2025 Conference.",
      },
    ],
  },
  {
    avatar: "/images/leadership/Pelumi-Abimbola.jpg",
    name: "Pelumi Abimbola",
    recording:
      "https://drive.google.com/file/d/1LO_FoXe4DzhuQktFcUPlmGbnV9JVZDn0/preview",
    plans: [
      "Scientific and Professional Experience: As a Graduate Research Assistant at Mississippi State University, Pelumi has over six years of experience in NLP and Big Data, with two published papers and one in progress. Her background includes roles such as NLP Research Assistant in India and Data Analyst for a humanitarian project in Nigeria, showcasing a strong track record in cutting-edge research and analytics.",
      "Leadership and Mentorship: Pelumi is a current MCBIOS member. She has demonstrated leadership both professionally and personally, including roles as Program Director for the African Students Association and Academic Director during undergraduate studies. She has also mentored interns and graduate trainees, reflecting a commitment to developing new talent.",
    ],
    overview: [
      {
        heading: "Establishing a Student Chapter",
        content:
          "Pelumi plans to create a student chapter of MCBIOS at Mississippi State University, which will enhance community engagement and provide support for peers in bioinformatics and computational biology.",
      },
      {
        heading: "Promoting Bioinformatics Activities",
        content:
          "Pelumi is a current MCBIOS member. She has demonstrated leadership both professionally and personally, including roles as Program Director for the African Students Association and Academic Director during undergraduate studies. She has also mentored interns and graduate trainees, reflecting a commitment to developing new talent.",
      },
      {
        heading: "Fostering Collaboration amongst trainee members",
        content:
          "By facilitating collaboration and engagement, Pelumi seeks to strengthen the MCBIOS trainee network and amplify its influence within the academic and scientific communities.",
      },
    ],
  },
];

export default function ElectionHero() {
  // Election is over
  return true ? (
    <>
      <div className="flex gap-2 items-center py-20 md:py-28 flex-col md:flex-row">
        <div className="flex flex-col gap-5 md:gap-10 -mb-60 md:-mb-15 ml-10 w-[80%] mx-auto">
          <div className="mx-auto w-full max-w-[90rem] px-4 md:px-6 lg:px-8">
            <h2 className="leading-[1.1] font-semibold text-3xl sm:text-4xl lg:text-6xl">
              <span className="relative after:w-full after:h-[30%] after:absolute after:bottom-1 after:left-0 after:bg-pink-400 after:z-[-1]">
                2024 Board Elections
              </span>
              <br />
            </h2>
            <div className="flex flex-col gap-3 w-[80%]">
              <p className="text-zinc-500 dark:text-zinc-400">
                Thank you to everyone who participated in the 2024 MCBIOS Board
                Member Elections! According to the MCBIOS Bylaws, every member
                is entitled to one vote and as usual its been a great chance for
                members to help shape the future of our organization.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-1 justify-center items-center overflow-x-clip relative w-full">
          <Blob className="absolute top-[-20%] left-0 -z-[1] h-[150%] w-[150%] text-red-50 dark:text-red-950" />
          <div className="relative h-[300px] rounded-2xl w-full overflow-hidden" />
        </div>
      </div>
      <div className="flex max-w-5xl mx-auto px-7 gap-5 items-center sm:items-center md:items-center lg:items-normal flex-col sm:flex-col md:flex-col lg:flex-row">
        {nominees.map((nominee) => (
          <ElectionNominee
            key={nominee.name}
            isPrez={nominee.isPrez}
            avatar={nominee.avatar}
            name={nominee.name}
            overview={nominee.overview}
            plans={nominee.plans}
            recording={nominee.recording}
            electionOver
          />
        ))}
      </div>
    </>
  ) : (
    <>
      <div className="flex gap-2 items-center py-20 md:py-28 flex-col md:flex-row">
        <div className="flex flex-col gap-5 md:gap-10 -mb-60 md:-mb-15 ml-10 w-[80%] mx-auto">
          <div className="mx-auto w-full max-w-[90rem] px-4 md:px-6 lg:px-8">
            <h2 className="leading-[1.1] font-semibold text-3xl sm:text-4xl lg:text-6xl">
              <span className="relative after:w-full after:h-[30%] after:absolute after:bottom-1 after:left-0 after:bg-pink-400 after:z-[-1]">
                2024 Board Elections
              </span>
              <br />
              <span className="text-pink-400">Its time to vote!</span>
            </h2>
            <div className="flex flex-col gap-3 w-[80%]">
              <p className="text-zinc-500 dark:text-zinc-400">
                The MCBIOS board member elections will take place in September
                2024. According to the MCBIOS Bylaws, every member is entitled
                to one vote. This is a great chance for you to help shape the
                future of our organization.
              </p>
              <p className="text-zinc-500 dark:text-zinc-400">
                This year, we have one candidate for the position of President
                Elect and one candidate for the Student Board Member position.
                Detailed information about each candidate is provided below. The
                election will be conducted electronically. Please keep an eye on
                your email for notifications, candidate speeches, and
                instructions on how to cast your vote.
              </p>
            </div>
          </div>
          <div className="flex gap-4 sm:gap-6 flex-col sm:flex-row">
            <NextLink
              href="https://x3yn84lm.forms.app/elections-2024"
              target="_blank"
              className="btn btn-lg rounded-full font-normal px-6 mx-auto bg-pink-500 text-white hover:bg-pink-700"
            >
              Voting Closed
            </NextLink>
          </div>
        </div>
        <div className="flex flex-1 justify-center items-center overflow-x-clip relative w-full">
          <Blob className="absolute top-[-20%] left-0 -z-[1] h-[150%] w-[150%] text-red-50 dark:text-red-950" />
          <div className="relative h-[300px] rounded-2xl w-full overflow-hidden" />
        </div>
      </div>
      <div className="flex max-w-5xl mx-auto px-7 gap-5 items-center sm:items-center md:items-center lg:items-normal flex-col sm:flex-col md:flex-col lg:flex-row">
        {nominees.map((nominee) => (
          <ElectionNominee
            key={nominee.name}
            isPrez={nominee.isPrez}
            avatar={nominee.avatar}
            name={nominee.name}
            overview={nominee.overview}
            plans={nominee.plans}
            recording={nominee.recording}
          />
        ))}
      </div>
    </>
  );
}

const Blob = ({ className }: { className: string }) => (
  <svg viewBox="0 0 578 440" fill="none" className={className} aria-hidden>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M239.184 439.443c-55.13-5.419-110.241-21.365-151.074-58.767C42.307 338.722-7.478 282.729.938 221.217c8.433-61.644 78.896-91.048 126.871-130.712 34.337-28.388 70.198-51.348 112.004-66.78C282.34 8.024 325.382-3.369 370.518.904c54.019 5.115 112.774 10.886 150.881 49.482 39.916 40.427 49.421 100.753 53.385 157.402 4.13 59.015 11.255 128.44-30.444 170.44-41.383 41.683-111.6 19.106-169.213 30.663-46.68 9.364-88.56 35.21-135.943 30.551z"
      fill="currentColor"
    />
  </svg>
);
