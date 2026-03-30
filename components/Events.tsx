import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const events = [
  {
    badge: "Workshop",
    title: "Entrepreneurship Workshop with Mr. Sivasankaran",
    description:
      "An interactive session on entrepreneurial fundamentals, idea validation, and building a startup roadmap.",
    date: "June 15, 2023",
    location: "Main Auditorium",
  },
  {
    badge: "Bootcamp",
    title: "EDII Bootcamp",
    description:
      "A hands-on bootcamp focused on problem discovery, rapid prototyping, and pitching with mentor feedback.",
    date: "July 22, 2023",
    location: "Innovation Lab",
  },
  {
    badge: "Summit",
    title: "Innovation Summit",
    description:
      "A platform to learn from founders and industry experts while exploring emerging trends in innovation.",
    date: "August 10, 2023",
    location: "Convention Center",
  },
  {
    badge: "Hackathon",
    title: "Startup Spark Hackathon",
    description:
      "Build solutions in teams, validate ideas quickly, and present prototypes to a panel of mentors.",
    date: "September 5, 2023",
    location: "Tech Hub",
  },
  {
    badge: "Conference",
    title: "Tech Business Hub Conference",
    description:
      "Connect with the entrepreneurial community and explore how technology drives business impact.",
    date: "October 18, 2023",
    location: "Business Center",
  },
  {
    badge: "Showcase",
    title: "Pitch Perfect Startup Showcase",
    description:
      "A showcase for student founders to pitch ideas, gain feedback, and discover collaboration opportunities.",
    date: "November 12, 2023",
    location: "Presentation Hall",
  },
] as const;

export function Events() {
  return (
    <section id="events" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-wide text-primary">OUR EVENTS</h2>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-primary" />
          <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground">
            Discover our exciting lineup of events designed to inspire, educate,
            and connect the entrepreneurial community.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={`${event.title}-${event.date}`} className="flex flex-col">
              <CardHeader className="space-y-3">
                <div>
                  <Badge>{event.badge}</Badge>
                </div>
                <CardTitle className="text-base">{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <p className="text-sm text-muted-foreground">{event.description}</p>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="font-medium">Date:</span>{" "}
                    <span className="text-muted-foreground">{event.date}</span>
                  </div>
                  <div>
                    <span className="font-medium">Location:</span>{" "}
                    <span className="text-muted-foreground">
                      {event.location}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button variant="secondary">View More Events</Button>
        </div>
      </div>
    </section>
  );
}
