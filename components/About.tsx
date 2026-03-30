import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { value: "500+", label: "Students Empowered" },
  { value: "50+", label: "Startups Launched" },
  { value: "100+", label: "Ideas Nurtured" },
  { value: "25+", label: "Awards Won" },
] as const;

export function About() {
  return (
    <section id="about" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-wide text-primary">OUR STORY</h1>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-primary" />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="max-w-2xl">
            <div className="flex items-start gap-4">
              <div className="mt-1 h-6 w-1 rounded-full bg-primary" />
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  EIDC Story
                </h2>
                <div className="mt-5 space-y-5 text-base leading-7 text-muted-foreground">
                  <p>
                    Founded with a vision to transform the entrepreneurial landscape at
                    Rajalakshmi Engineering College, our E-Cell has been the cornerstone
                    of innovation and startup culture since its inception. We believe
                    that every student has the potential to be a game-changer, and our
                    mission is to provide them with the platform, resources, and
                    mentorship needed to turn their ideas into reality.
                  </p>
                  <p>
                    From hosting ideation workshops to facilitating funding connections,
                    we’ve created an ecosystem where creativity meets opportunity. Our
                    journey has been marked by countless success stories of students who
                    dared to dream and achieved the extraordinary.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card className="mx-auto w-full max-w-xl">
            <CardHeader>
              <CardTitle className="text-base text-primary">
                Message from the Faculty Co-ordinator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-sm text-muted-foreground">
              <p className="leading-6 italic">
                At E-Cell REC, we don’t just teach entrepreneurship - we live it. Our
                commitment is to nurture the entrepreneurial spirit in every student and
                provide them with the tools to build sustainable, impactful ventures
                that can change the world.
              </p>
              <div className="space-y-1">
                <div className="font-medium text-foreground">Dr. V. Sampath Kumar</div>
                <div>M.Tech., Ph.D.</div>
                <div>Director – Startup HQ</div>
                <div>Head – Entrepreneurship Development Cell</div>
                <div>Rajalakshmi Engineering College, Chennai</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader>
                <CardTitle className="text-2xl [font-family:var(--font-oxanium)]">
                  {stat.value}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {stat.label}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
