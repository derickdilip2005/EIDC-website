 "use client";

import * as React from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MorphingSquare } from "@/components/ui/morphing-square";
import { ImageSwiper } from "@/components/ui/image-swiper";

const events = [
  {
    type: "Community",
    title: "EIDC Day",
    description:
      "An interactive EIDC Day bringing members together to connect, collaborate, and learn about the club’s journey and vision.\nThrough discussions, Q&A, and team ideation activities, members explored event ideas and contributed to shaping future initiatives of the community.",
    date: "24.02.2026",
    venue: "Heritage Hall",
  },
  {
    type: "Workshop",
    title: "Startup 101",
    description:
      "A hands-on Design Thinking workshop by Mr. Praveen Thiyagarajan, introducing students to real-world startup thinking through problem identification, idea validation, and rapid prototyping.\nStudents collaborated to solve real problems within their college ecosystem, gaining practical experience in teamwork, decision-making, and entrepreneurial problem-solving.",
    date: "29.01.2026",
    venue: "Startup HQ",
  },
  {
    type: "E-Conclave",
    title: "Beyond College",
    description:
      "A dynamic session focused on preparing students for opportunities beyond academics through innovation, entrepreneurship, and real-world exposure.\nIndustry speakers Nissy, Sameer Z, and Devadarshini shared insights on career growth, startup experiences, and the importance of thinking beyond conventional paths.",
    date: "07.10.2025",
    venue: "Main Seminar Hall",
  },
  {
    type: "E-Conclave",
    title: "E-Conclave (Vol-1)",
    description:
      "An interactive entrepreneurship conclave featuring Nithin Alexander and Alfred Joshua, sharing real-world insights from their journeys in community building, digital media, and startups.\nStudents explored topics like personal branding, startup validation, networking, and content-driven business growth through engaging discussions and Q&A.",
    date: "26.09.2025",
    venue: "Indoor Auditorium",
  },
  {
    type: "Investiture",
    title: "ENTRÈE’25",
    description:
      "The official investiture ceremony marking the induction of new members and the elevation of existing members into leadership roles for the academic year 2025–2026.\nAn inspiring address by the Head of MSME, Kanchipuram District highlighted entrepreneurship, MSME opportunities, and the importance of building a strong startup mindset.",
    date: "26.09.2025",
    venue: "Indoor Auditorium",
  },
] as const;

type EventType = (typeof events)[number]["type"];

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 3v3M16 3v3M4 9h16M6 6h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MapPinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 22s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 11.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GalleryIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 9h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 15l2-2 2 2 3-3 2 2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 5v12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6 13l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 19V7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6 11l6-6 6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TypeIcon({ type }: { type: EventType }) {
  if (type === "Workshop") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M14 3l7 7-4 4-7-7 4-4Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 21l6-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 10l4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "Investiture") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M12 2l3 7h7l-5.5 4 2 7-6.5-4.5L5.5 20l2-7L2 9h7l3-7Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "Community") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M16 11a4 4 0 1 0-8 0"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M5 21a7 7 0 0 1 14 0"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M19 8a3 3 0 0 1 3 3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <path
        d="M8 12h8M8 16h5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 4h10a2 2 0 0 1 2 2v12l-3-2-3 2-3-2-3 2V6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Events() {
  const [expanded, setExpanded] = React.useState(false);
  const visibleEvents = expanded ? events : events.slice(0, 3);
  const [galleryEvent, setGalleryEvent] = React.useState<string | null>(null);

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

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleEvents.map((event) => (
            <Card
              key={`${event.title}-${event.date}`}
              className="group relative flex h-full flex-col overflow-hidden border-border/60 bg-background/30 transition-transform duration-300 hover:-translate-y-1 hover:bg-background/35"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.12),transparent_55%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.08),transparent_55%)]" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

              <CardHeader className="relative space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="min-w-0 truncate text-lg font-semibold tracking-tight text-primary sm:text-xl">
                    {event.title}
                  </CardTitle>
                  <div className="mt-0.5 inline-flex shrink-0 items-center gap-2 rounded-xl border border-border/60 bg-background/35 px-3 py-2 text-xs font-semibold tracking-[0.18em] text-foreground/85 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary/90" />
                    <TypeIcon type={event.type} />
                    <span>{event.type}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="relative flex flex-1 flex-col gap-6">
                <div className="flex-1 space-y-3 text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
                  {event.description.split("\n").map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <div className="mt-auto grid gap-3 text-sm">
                  <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/25 px-4 py-3 backdrop-blur">
                    <CalendarIcon className="h-4 w-4 text-foreground/80" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold tracking-[0.18em] text-muted-foreground">DATE</div>
                      <div className="truncate font-semibold text-foreground/85">{event.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/25 px-4 py-3 backdrop-blur">
                    <MapPinIcon className="h-4 w-4 text-foreground/80" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold tracking-[0.18em] text-muted-foreground">VENUE</div>
                      <div className="truncate font-semibold text-foreground/85">{event.venue}</div>
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="relative">
                <Button
                  className="w-full gap-2 bg-red-500 text-white hover:bg-red-600"
                  onClick={() => setGalleryEvent(event.title)}
                >
                  <GalleryIcon className="h-4 w-4" />
                  View Gallery
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {events.length > 3 ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              className={`${buttonVariants({ variant: "outline" })} min-w-40 justify-between gap-3 px-5`}
              onClick={() => setExpanded((value) => !value)}
            >
              <span>{expanded ? "View Less" : "View More"}</span>
              {expanded ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowDownIcon className="h-4 w-4" />}
            </button>
          </div>
        ) : null}

        {galleryEvent ? (
          <GalleryModal title={galleryEvent} onClose={() => setGalleryEvent(null)} />
        ) : null}
      </div>
    </section>
  );
}

function GalleryModal({ title, onClose }: { title: string; onClose: () => void }) {
  const [images, setImages] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    const folder = `/pics/events/${encodeURIComponent(title)}`;
    const tryExts = ["jpg", "jpeg", "png"];

    const checkImage = (url: string) =>
      new Promise<boolean>((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
      });

    const run = async () => {
      const found: string[] = [];
      for (let i = 1; i <= 30; i++) {
        let ok = false;
        for (const ext of tryExts) {
          const url = `${folder}/${i}.${ext}`;
          const exists = await checkImage(url);
          if (exists) {
            found.push(url);
            ok = true;
            break;
          }
        }
        if (!ok) {
          // continue scanning in case numbering is non-contiguous
        }
      }
      if (!cancelled) {
        setImages(found);
        setLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [title]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="mx-4 w-full max-w-5xl rounded-xl border border-border/60 bg-background/95 p-4 shadow-xl">
        <div className="flex items-center justify-between gap-3 border-b border-border/60 px-2 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary/90" />
            <div className="text-sm font-semibold tracking-wide text-primary">{title} Gallery</div>
          </div>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>

        <div className="grid place-items-center p-4">
          {loading ? (
            <MorphingSquare message="Loading gallery..." />
          ) : images.length === 0 ? (
            <div className="text-sm text-muted-foreground">No images found in this gallery.</div>
          ) : (
            <ImageSwiper images={images.join(",")} cardWidth={320} cardHeight={420} />
          )}
        </div>
      </div>
    </div>
  );
}
