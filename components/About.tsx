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
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-wide text-primary">
              OUR STORY
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Your Vision, Our Expertise, Your Success Gets Noticed
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              The Entrepreneurship and Innovation Development Cell (EIDC) at
              Rajalakshmi Engineering College was founded to help students turn
              ideas into real solutions. We create a supportive environment where
              innovators can learn the fundamentals of entrepreneurship, validate
              their concepts, connect with mentors, and build startups with
              confidence.
            </p>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="text-base">Faculty Coordinator</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-sm text-muted-foreground">
                <div className="font-medium text-foreground">
                  Dr. V. Sampath Kumar
                </div>
                <div>M.Tech., Ph.D.</div>
                <div>Director – Startup HQ</div>
                <div>Head – Entrepreneurship and Innovation Development Cell</div>
                <div>Rajalakshmi Engineering College, Chennai</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardHeader>
                  <CardTitle className="text-2xl">{stat.value}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {stat.label}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
