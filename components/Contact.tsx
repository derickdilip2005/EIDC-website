import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-wide text-primary">GET IN TOUCH</h2>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-primary" />
          <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground">
            Reach out to collaborate, join our initiatives, or learn more about
            EIDC programs and events.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="space-y-2">
                <div className="font-medium text-foreground">
                  Entrepreneurship and Innovation Development Cell
                </div>
                <div>Rajalakshmi Engineering College</div>
                <div>Thandalam, Chennai – 602105</div>
              </div>

              <div className="grid gap-3">
                <div>
                  <div className="font-medium text-foreground">Email</div>
                  <a className="text-primary" href="mailto:ecell@rajalakshmi.edu.in">
                    ecell@rajalakshmi.edu.in
                  </a>
                </div>
                <div>
                  <div className="font-medium text-foreground">Phone</div>
                  <a className="text-primary" href="tel:+919876543210">
                    +91 98765 43210
                  </a>
                </div>
                <div>
                  <div className="font-medium text-foreground">Office Hours</div>
                  <div>Mon–Fri: 9:00 AM – 6:00 PM</div>
                  <div>Sat: 9:00 AM – 2:00 PM</div>
                  <div>Sun: Closed</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium" htmlFor="name">
                    Name
                  </label>
                  <Input id="name" name="name" placeholder="Your name" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium" htmlFor="email">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium" htmlFor="subject">
                    Subject
                  </label>
                  <Input id="subject" name="subject" placeholder="Subject" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium" htmlFor="message">
                    Message
                  </label>
                  <Textarea id="message" name="message" placeholder="Write your message..." />
                </div>
                <Button type="button" className="w-full sm:w-fit">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 overflow-hidden rounded-lg border border-border">
          <iframe
            title="Rajalakshmi Engineering College Map"
            src="https://www.google.com/maps?q=Rajalakshmi%20Engineering%20College%20Thandalam&output=embed"
            className="h-[320px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
