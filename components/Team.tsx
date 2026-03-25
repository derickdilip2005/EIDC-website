import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Joel",
    role: "PRESIDENT",
    skills: ["Leadership", "Strategy", "Public Speaking"],
  },
  {
    name: "Manish",
    role: "VICE PRESIDENT",
    skills: ["Operations", "Team Management", "Event Planning"],
  },
  {
    name: "Jayden",
    role: "CEO",
    skills: ["Innovation", "Technology", "Business Development"],
  },
] as const;

export function Team() {
  return (
    <section id="team" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Our Team
          </h2>
          <p className="max-w-3xl text-base text-muted-foreground">
            Meet the passionate individuals driving innovation and entrepreneurship.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <Card key={member.name} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-base">{member.name}</CardTitle>
                  <Badge variant="secondary" className="border-primary text-primary">
                    {member.role}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1 space-y-3">
                <div className="text-sm font-medium">Skills</div>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <Badge key={`${member.name}-${skill}`}>{skill}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter />
            </Card>
          ))}
        </div>

        <Card className="mt-10">
          <CardHeader>
            <CardTitle className="text-base">Join Our Growing Team</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row">
            <Button variant="secondary" asChild>
              <a href="#team">Meet the Full Team</a>
            </Button>
            <Button asChild>
              <a href="#contact">Join Our Team</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
