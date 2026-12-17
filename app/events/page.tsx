import { Tabs } from "@ark-ui/react/tabs";
import { ConferenceRegistration } from "@/components/ConferenceRegistration";
import { PageViewTracker } from "@/components/PageViewTracker";
import { Events } from "@/lib/constants";
import CareerDev from "@/public/images/banners/career-development.jpg";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events | MidSouth Computational Biology and Bioinformatics Society",
  description:
    "MCBIOS is a non-profit organization founded in 2003. What began as a grassroots effort led by a small group of researchers at the FDA NCTR (located in Little Rock, Arkansas) has since grown significantly. We are now one of only two regional societies in North America (alongside GLBIO) affiliated with ISCB, the world's largest bioinformatics society.",
};

export default function Page() {
  return (
    <div className="mx-auto w-full px-4 md:px-6 lg:px-8 max-w-6xl py-10">
      <PageViewTracker event={Events.NAV.EVENTS} />
      <div className="flex flex-col gap-10">
        <h2 className="font-semibold text-xl leading-tight text-center">
          Events
        </h2>

        <Tabs.Root aria-label="Event Types" defaultValue="upcoming">
          <Tabs.List className="mb-4 flex gap-1 rounded-md bg-zinc-100 p-1 dark:bg-zinc-900">
            <Tabs.Trigger className="flex-1 cursor-pointer rounded-sm px-4 py-2 text-sm font-medium data-selected:bg-white data-selected:shadow-sm dark:data-selected:bg-black" value="upcoming">Upcoming Events</Tabs.Trigger>
            <Tabs.Trigger className="flex-1 cursor-pointer rounded-sm px-4 py-2 text-sm font-medium data-selected:bg-white data-selected:shadow-sm dark:data-selected:bg-black" value="career">Career Development</Tabs.Trigger>
            <Tabs.Trigger className="flex-1 cursor-pointer rounded-sm px-4 py-2 text-sm font-medium data-selected:bg-white data-selected:shadow-sm dark:data-selected:bg-black" value="working">Working Groups</Tabs.Trigger>
          </Tabs.List>

          {/* Upcoming Events */}
          <Tabs.Content value="upcoming">
            <ConferenceRegistration />
          </Tabs.Content>

          {/* Career Development */}
          <Tabs.Content value="career">
            <div className="flex flex-col gap-8">
              <div>
                <img
                  src={CareerDev.src}
                  alt="Career Development Series"
                  className="mx-auto px-5 md:px-10 lg:px-20"
                />
              </div>

              <hr className="w-full border-t" />

              <p>
                Career Development Seminars are workshops and presentations free
                and open to all MCBIOS members, especially for trainees and
                junior faculty. Topics include professional development,
                mentoring from academia and industry leaders, grant and
                manuscript writing, and best practices for building an impactful
                career in biomedical data sciences. Seminars are offered monthly
                as virtual sessions, with in-person offerings during the MCBIOS
                Annual Conference.
              </p>

              <hr className="w-full border-t" />

              <p className="text-center font-medium">
                Check in with us later for updates
              </p>
            </div>
          </Tabs.Content>

          {/* Working Groups */}
          <Tabs.Content value="working">
            <div className="flex flex-col gap-6">
              <hr className="w-full border-t" />

              <p className="text-lg">
                MCBIOS encourages the formation of working groups. Groups
                require:
              </p>

              <ul className="list-disc pl-4 list-disc">
                <li>At least three members</li>
                <li>An elected chairman</li>
                <li>
                  A regular meeting schedule, with a minimum of two meetings per
                  year
                </li>
                <li>A purpose for organizing</li>
              </ul>

              <p className="text-lg">
                To apply for recognition as an MCBIOS working group, please
                contact any Board Member or send us a message with the
                information above, along with a copy of your bylaws if
                applicable.
              </p>

              <hr className="w-full border-t" />

              <p className="text-center font-medium">
                Check in with us later for updates
              </p>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
  );
}
