import Event_card from "@/components/UI/Event_card";
import ExploreBtn from "@/components/UI/ExploreBtn";
import { events } from "@/lib/constants";
import Link from "next/link";


export default function Home() {
  return (
    <div className="min-h-screen  ">
      <h1>
        Welcome to Nexus Event Management Platform
      </h1>
      <ExploreBtn />
      <div className="mt-7 space-y-7">
        <ul className="events ">
          {events.map((event, index) => (
            <Link href={event.slug} key={index} className=" event-card">
              <Event_card {...event} />

            </Link>
          ))
          }
        </ul>
      </div>
    </div>
  );
}
