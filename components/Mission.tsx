import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Mission() {
  return (
    <section id="mission" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="grid items-stretch gap-6 md:grid-cols-2">
          <Card className="h-full">
            <CardHeader>
              <h1 className="text-3xl font-semibold tracking-wide text-primary">OUR MISSION</h1>
              <CardTitle className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Nurturing Entrepreneurial Spirit Through Innovation And Action
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 text-base leading-7 text-muted-foreground">
              Our mission is to equip students with the mindset, skills, and support
              required to pursue entrepreneurship. Through workshops, mentoring, events,
              and hands-on programs, EIDC helps students identify real problems, build
              viable solutions, and develop the confidence to launch impactful ventures.
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <h1 className="text-3xl font-semibold tracking-wide text-primary">OUR VISION</h1>
              <CardTitle className="text-2xl font-semibold tracking-tight sm:text-3xl">
                From Classrooms To Unicorns, Empowering Student Visionaries
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 text-base leading-7 text-muted-foreground">
              Our vision is to build a strong startup ecosystem within the campus by
              inspiring students to innovate, collaborate, and create sustainable
              enterprises. We aim to be a launchpad for student founders and a hub where
              ideas grow into products, startups, and scalable innovations.
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
