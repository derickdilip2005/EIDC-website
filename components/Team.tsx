import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProfileCard from "@/components/ui/profile-card";

const teamMembers = [
  {
    name: "Joel Sam O",
    title: "PRESIDENT",
    handle: "joezster",
    avatarUrl: "/pics/joel.png",
    linkedinUrl: "https://www.linkedin.com/in/joel-sam-284685286/",
    emailUrl: "#",
  },
  {
    name: "Manish UJ",
    title: "VICE PRESIDENT",
    handle: "manishhh.x_",
    avatarUrl: "/pics/manish.png",
    linkedinUrl: "https://www.linkedin.com/in/manishuj16/",
    emailUrl: "#",
  },
  {
    name: "Jayden Vamin Dharmaraj",
    title: "CEO",
    handle: "jayden",
    avatarUrl: "/pics/jayden.png",
    linkedinUrl: "https://www.linkedin.com/in/jayden-vamin-dharmaraj-522911258/",
    emailUrl: "#",
  },
] as const;

export function Team() {
  return (
    <section id="team" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-wide text-primary">OUR TEAM</h2>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-primary" />
          <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground">
            Meet the passionate individuals driving innovation and entrepreneurship.
          </p>
        </div>

        <div className="mt-10 grid justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <ProfileCard
              key={member.name}
              name={member.name}
              title={member.title}
              handle={member.handle}
              avatarUrl={member.avatarUrl}
              showUserInfo
              enableTilt={true}
              enableMobileTilt
              behindGlowColor="rgba(255, 120, 120, 0.6)"
              iconUrl="/assets/demo/logopattern.svg"
              grainUrl="/assets/demo/grain.svg"
              behindGlowEnabled
              innerGradient="linear-gradient(145deg,#7a1f2a8c 0%,#ff8a8a44 100%)"
              linkedinUrl={member.linkedinUrl}
              emailUrl={member.emailUrl}
            />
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
