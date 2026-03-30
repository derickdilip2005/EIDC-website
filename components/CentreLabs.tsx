import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const centres = [
  {
    title: "Startup Incubation Centre",
    features: [
      "24/7 Access",
      "High-speed Internet",
      "Prototyping Facilities",
      "Legal & Financial Advisory",
    ],
  },
  {
    title: "Innovation Lab",
    features: ["AI/ML Workstations", "3D Printers", "IoT Development Kits", "VR/AR Equipment"],
  },
  {
    title: "Design Thinking Space",
    features: [
      "Flexible Workspaces",
      "Digital Whiteboards",
      "Design Thinking Tools",
      "Collaboration Areas",
    ],
  },
  {
    title: "Maker Space",
    features: ["Workshop Tools", "Electronics Lab", "CNC Machines", "Safety Equipment"],
  },
] as const;

export function CentreLabs() {
  return (
    <section id="centre-labs" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-wide text-primary">CENTRE & LABS</h2>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-primary" />
          <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground">
            State-of-the-art facilities designed to nurture innovation.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {centres.map((centre) => (
            <Card key={centre.title}>
              <CardHeader>
                <CardTitle className="text-base">{centre.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="list-inside list-disc space-y-1">
                  {centre.features.map((feature) => (
                    <li key={`${centre.title}-${feature}`}>{feature}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-10">
          <CardHeader>
            <CardTitle className="text-base">Ready to Start Your Journey?</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row">
            <Button variant="secondary" asChild>
              <a href="#contact">Book a Tour</a>
            </Button>
            <Button asChild>
              <a href="#contact">Apply for Incubation</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
