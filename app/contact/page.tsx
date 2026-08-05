"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "novapick612@gmail.com",
    link: "mailto:novapick612@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "01556123612",
    link: "tel:01556123612",
  },
  {
    icon: Phone,
    title: "Phone 2",
    value: "0111295337",
    link: "tel:0111295337",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat on WhatsApp",
    link: "https://wa.me/201556123612",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <section className="py-20 lg:py-32 bg-linear-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Contact Us</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-balance">
                Contact NOVA-PICK
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For inquiries, please reach out directly via email or phone. Our
                team is ready to help.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              {contactInfo.map((item) => (
                <Card key={item.title}>
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">{item.title}</div>
                      <a
                        href={item.link}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.value}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Address</div>
                    <p className="text-sm text-muted-foreground">
                      Office 1, 2nd floor, bldg. 85, road 9, Maadi, Cairo
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
