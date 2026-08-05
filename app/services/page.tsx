import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CTASection } from "@/components/sections/cta-section";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Globe,
  Smartphone,
  Monitor,
  Users,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cloud,
  Palette,
} from "lucide-react";

const services = [
  {
    id: "ssos",
    icon: Shield,
    title: "Smart School Operating System (SSOS)",
    description:
      "A complete system that provides a fully integrated Smart School Operating System, not just isolated software or hardware.",
    features: [
      "Unified school operations platform",
      "Student safety and safeguarding workflows",
      "Transparent communication and reporting",
      "Connected software and smart hardware",
      "Data-driven education management",
      "Scalable governance and compliance tools",
    ],
    technologies: [
      "IoT",
      "Cloud Platforms",
      "Data Analytics",
      "Role-Based Access",
      "Secure APIs",
      "Real-Time Dashboards",
    ],
  },
  {
    id: "web",
    icon: Globe,
    title: "Web Development",
    description:
      "Custom web applications built with modern technologies for optimal performance and scalability.",
    features: [
      "Responsive & Mobile-First Design",
      "Progressive Web Apps (PWA)",
      "E-commerce Solutions",
      "Content Management Systems",
      "Custom Web Applications",
      "API Development & Integration",
    ],
    technologies: [
      "React",
      "Next.js",
      "Vue.js",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Native and cross-platform mobile apps for iOS and Android that delight users.",
    features: [
      "Native iOS Development",
      "Native Android Development",
      "Cross-Platform Solutions",
      "App Store Optimization",
      "Push Notifications",
      "Offline-First Architecture",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
  },
  {
    id: "desktop",
    icon: Monitor,
    title: "Desktop Software",
    description:
      "Powerful desktop applications for Windows, macOS, and Linux platforms.",
    features: [
      "Cross-Platform Applications",
      "System Integration",
      "Data Management Tools",
      "Automation Software",
      "Legacy System Modernization",
      "Custom Business Tools",
    ],
    technologies: ["Electron", ".NET", "C++", "Python", "Qt"],
  },
  // {
  //   id: "consulting",
  //   icon: Users,
  //   title: "IT Consulting",
  //   description:
  //     "Expert guidance on technology strategy and digital transformation.",
  //   features: [
  //     "Technology Assessment",
  //     "Architecture Design",
  //     "Digital Strategy",
  //     "Process Optimization",
  //     "Team Augmentation",
  //     "Training & Workshops",
  //   ],
  //   technologies: ["Agile", "DevOps", "Cloud Migration", "Microservices"],
  // },
  {
    id: "api",
    icon: Zap,
    title: "API Development",
    description:
      "Robust and scalable APIs that power your applications and integrations.",
    features: [
      "RESTful API Design",
      "GraphQL Development",
      "Third-Party Integrations",
      "API Documentation",
      "Rate Limiting & Security",
      "Webhook Implementation",
    ],
    technologies: ["REST", "GraphQL", "gRPC", "OpenAPI", "WebSockets"],
  },
  {
    id: "security",
    icon: Shield,
    title: "Security Solutions",
    description:
      "Comprehensive security services to protect your digital assets.",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Secure Code Review",
      "Compliance Consulting",
      "Incident Response",
      "Security Training",
    ],
    technologies: ["OWASP", "SOC 2", "GDPR", "ISO 27001"],
  },
];

const processSteps = [
  {
    icon: Users,
    title: "Discovery",
    description:
      "We start by understanding your business goals, requirements, and challenges.",
  },
  {
    icon: Palette,
    title: "Design",
    description:
      "Our team creates detailed designs and prototypes for your approval.",
  },
  {
    icon: Code2,
    title: "Development",
    description:
      "We build your solution using agile methodologies and best practices.",
  },
  {
    icon: CheckCircle2,
    title: "Testing",
    description: "Rigorous testing ensures quality, performance, and security.",
  },
  {
    icon: Cloud,
    title: "Deployment",
    description: "We deploy your solution and provide ongoing support.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-linear-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Our Services</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-balance">
                Comprehensive Software Solutions
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From web and mobile development to enterprise solutions, we
                offer a full spectrum of software services tailored to your
                business needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {services.map((service) => (
                <Card
                  key={service.id}
                  id={service.id}
                  className="group relative flex h-full flex-col overflow-hidden border-border/60 bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-accent to-primary opacity-80" />
                  <CardHeader className="p-6 pb-4">
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/15 transition-colors group-hover:bg-primary/15">
                        <service.icon className="h-7 w-7 text-primary" />
                      </div>
                      <Badge
                        variant="outline"
                        className="border-primary/20 bg-primary/5 text-primary"
                      >
                        NOVA-PICK
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl leading-tight">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="pt-2 text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col p-6 pt-2">
                    <div className="mb-7 grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    {/*    <div className="mt-auto rounded-2xl border border-primary/10 bg-muted/40 p-4">
                      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
                        Related Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="bg-background/80 px-3 py-1.5 text-xs font-medium"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div> */}
                    <Button asChild className="mt-6 w-full sm:w-fit">
                      <Link href="/contact">
                        Discuss This Service
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Our Development Process
              </h2>
              <p className="text-lg text-muted-foreground">
                A proven methodology that ensures successful project delivery
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {processSteps.map((step, index) => (
                <div key={step.title} className="relative">
                  <Card className="text-center h-full">
                    <CardContent className="pt-6">
                      <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-bold">
                        {index + 1}
                      </div>
                      <h3 className="font-semibold text-lg mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-muted-foreground">
                      <ArrowRight className="h-6 w-6" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
