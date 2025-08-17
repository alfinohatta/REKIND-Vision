
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Award, Bot, Building, ChevronRight, Cpu, Factory, Leaf, TestTube, Users, Wind, Zap, Lightbulb, ShieldCheck, Trophy, MapPin, Phone, Mail, HelpCircle } from "lucide-react";

const services = [
  {
    icon: <Zap className="w-8 h-8 mb-4 text-primary" />,
    title: "Gas",
    description: "Pioneering solutions in gas processing and transportation.",
    image: "https://placehold.co/400x300.png",
    hint: "natural gas pipeline"
  },
  {
    icon: <Wind className="w-8 h-8 mb-4 text-primary" />,
    title: "Geothermal",
    description: "Harnessing earth's heat for sustainable energy.",
    image: "https://placehold.co/400x300.png",
    hint: "geothermal plant"
  },
  {
    icon: <Factory className="w-8 h-8 mb-4 text-primary" />,
    title: "Refinery",
    description: "Modernizing refineries for higher efficiency and output.",
    image: "https://placehold.co/400x300.png",
    hint: "oil refinery"
  },
  {
    icon: <TestTube className="w-8 h-8 mb-4 text-primary" />,
    title: "Petrochemical",
    description: "Building the future of the petrochemical industry.",
    image: "https://placehold.co/400x300.png",
    hint: "petrochemical complex"
  },
  {
    icon: <Cpu className="w-8 h-8 mb-4 text-primary" />,
    title: "Mineral",
    description: "Advanced mineral processing and extraction technologies.",
    image: "https://placehold.co/400x300.png",
    hint: "mining operation"
  },
  {
    icon: <Leaf className="w-8 h-8 mb-4 text-primary" />,
    title: "Environmental",
    description: "Developing infrastructure for a greener planet.",
    image: "https://placehold.co/400x300.png",
    hint: "water treatment facility"
  },
  {
    icon: <Building className="w-8 h-8 mb-4 text-primary" />,
    title: "Infrastructure",
    description: "Constructing the backbone of modern society.",
    image: "https://placehold.co/400x300.png",
    hint: "modern bridge city"
  },
];

const testimonials = [
  {
    name: "A. Suryadi",
    role: "CEO, Energi Maju",
    quote: "REKIND's expertise in geothermal projects is unparalleled. They delivered beyond our expectations with world-class efficiency and safety standards.",
    avatar: "https://placehold.co/100x100.png"
  },
  {
    name: "Siti Hartati",
    role: "Project Director, Petrokimia Nusantara",
    quote: "The professionalism and innovative spirit of the REKIND team were instrumental in the successful launch of our new petrochemical complex. A truly reliable partner.",
    avatar: "https://placehold.co/100x100.png"
  },
  {
    name: "B. Wiranto",
    role: "Operations Manager, GasCorp",
    quote: "From feasibility study to commissioning, REKIND has shown exceptional capability in managing large-scale gas infrastructure projects. Highly recommended.",
    avatar: "https://placehold.co/100x100.png"
  }
];

const faqItems = [
    {
      q: "What is REKIND's core business?",
      a: "Rekayasa Industri (REKIND) is a world-class Engineering, Procurement, Construction, and Commissioning (EPCC) company. We specialize in large industrial plants across sectors like Gas, Geothermal, Refinery, Petrochemical, and more."
    },
    {
      q: "How long has REKIND been in operation?",
      a: "REKIND was established by the Government of the Republic of Indonesia on August 12, 1981, with a mission to build national industrial capabilities."
    },
    {
      q: "Does REKIND operate internationally?",
      a: "Yes, while our roots are in Indonesia, we have collaborated on and executed projects globally, bringing our world-class EPCC services to international partners."
    },
    {
      q: "What makes REKIND different from other EPCC companies?",
      a: "Our key differentiators are our four decades of experience, a deep commitment to national development, world-class safety and quality standards, and a focus on innovative, sustainable solutions for the future of industry."
    },
    {
      q: "How does REKIND ensure project quality and safety?",
      a: "We adhere to the strictest international standards for quality (ISO 9001) and safety (ISO 45001). Our robust management systems and a culture of 'Safety First' are integral to every project we undertake, from planning to completion."
    },
    {
      q: "Can I partner with REKIND on a project?",
      a: "Absolutely. We believe in the power of collaboration and are always open to exploring strategic partnerships with companies that share our vision and values. Please reach out to our business development team through the contact form to initiate a discussion."
    }
];

const stats = [
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      value: "40+",
      label: "Years of Experience"
    },
    {
      icon: <Building className="w-8 h-8 text-primary" />,
      value: "140+",
      label: "Projects Completed"
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      value: "1000+",
      label: "Expert Engineers"
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      value: "10 GW+",
      label: "Energy Capacity Built"
    }
];

const companyValues = [
    {
      icon: <Lightbulb className="w-8 h-8 text-primary" />,
      title: "Innovation",
      description: "We foster a culture of creativity and forward-thinking to solve the industry's most complex challenges."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "Integrity",
      description: "Our commitment to ethical practices and transparency is the bedrock of our business."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Collaboration",
      description: "We believe in the power of teamwork, both internally and with our partners, to achieve shared success."
    },
    {
      icon: <Trophy className="w-8 h-8 text-primary" />,
      title: "Excellence",
      description: "We relentlessly pursue the highest standards in quality, safety, and performance in every project we undertake."
    }
];

const jobOpenings = [
  {
    title: "Senior Process Engineer",
    location: "Jakarta, Indonesia",
    description: "Lead the design and optimization of chemical processes for major industrial projects. Requires 8+ years of experience."
  },
  {
    title: "Project Manager - Geothermal",
    location: "Bandung, Indonesia",
    description: "Oversee the development of geothermal power projects from conception to completion. Strong leadership skills required."
  },
  {
    title: "HSE Specialist",
    location: "Surabaya, Indonesia",
    description: "Implement and monitor health, safety, and environmental standards across all our project sites."
  }
];

const partners = [
  { name: "Partner A", logo: "https://placehold.co/150x60.png?text=Partner+A" },
  { name: "Partner B", logo: "https://placehold.co/150x60.png?text=Partner+B" },
  { name: "Partner C", logo: "https://placehold.co/150x60.png?text=Partner+C" },
  { name: "Partner D", logo: "https://placehold.co/150x60.png?text=Partner+D" },
  { name: "Partner E", logo: "https://placehold.co/150x60.png?text=Partner+E" },
  { name: "Partner F", logo: "https://placehold.co/150x60.png?text=Partner+F" },
  { name: "Partner G", logo: "https://placehold.co/150x60.png?text=Partner+G" },
  { name: "Partner H", logo: "https://placehold.co/150x60.png?text=Partner+H" },
];


export default function Home() {
  const faqMidIndex = Math.ceil(faqItems.length / 2);
  const faqCol1 = faqItems.slice(0, faqMidIndex);
  const faqCol2 = faqItems.slice(faqMidIndex);

  return (
    <>
      <div className="flex flex-col min-h-screen bg-background text-foreground">
        <main className="flex-grow">
          <section id="home" className="pt-20 md:pt-32 pb-12 md:pb-24">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-1 gap-8 items-center">
                <div className="text-center">
                  <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 tracking-tighter">Engineering the Future</h1>
                  <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                    As a world-class EPCC company, REKIND transforms ambitious visions into industrial realities, driving progress for Indonesia and the world.
                  </p>
                  <div className="flex justify-center">
                      <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          Explore Our Projects <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                  </div>
                </div>
              </div>
              <div className="mt-16 md:mt-24">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="flex justify-center mb-2">{stat.icon}</div>
                      <div className="text-3xl md:text-4xl font-bold font-headline">{stat.value}</div>
                      <p className="text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="py-16 md:py-24 bg-secondary text-secondary-foreground">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div style={{ perspective: '1000px' }}>
                  <Image
                    src="https://placehold.co/600x400.png"
                    alt="REKIND Team"
                    width={600}
                    height={400}
                    className="rounded-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 hover:rotate-x-[15deg] hover:rotate-y-[-10deg] hover:shadow-[0_40px_70px_-20px_rgba(0,0,0,0.3)]"
                    data-ai-hint="engineering team discussion"
                  />
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">About REKIND</h2>
                  <p className="text-muted-foreground md:text-lg mb-4">
                    Established on August 12, 1981, by the Government of the Republic of Indonesia, Rekayasa Industri (REKIND) was founded to build national expertise in engineering, procurement, construction, and commissioning (EPCC). For over four decades, we have been a driving force in Indonesia's industrial development.
                  </p>
                  <p className="text-muted-foreground md:text-lg">
                    Our vision is to be a world-class integrated EPCC company that pioneers sustainable solutions. We are committed to innovation, quality, and safety, shaping the future of energy, resources, and infrastructure with integrity and a focus on national progress.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="services" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Expertise</h2>
                <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">From geothermal fields to complex refineries, we provide comprehensive EPCC services across key industrial sectors.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {services.map((service) => (
                  <Card key={service.title} className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    <CardHeader className="p-6">
                      <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110">{service.icon}</div>
                      <CardTitle className="font-headline text-xl text-center">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 text-center">
                      <CardDescription>{service.description}</CardDescription>
                    </CardContent>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={400}
                      height={300}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                      data-ai-hint={service.hint}
                    />
                    <CardFooter className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                       <Button variant="ghost" className="w-full text-white hover:bg-white/10">
                         Learn More <ChevronRight className="w-4 h-4 ml-2" />
                       </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </section>
          
          <section id="collections" className="py-16 md:py-24 bg-secondary text-secondary-foreground">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Project Collections</h2>
                <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">A showcase of our landmark projects and engineering achievements.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ perspective: '3000px' }}>
                <div className="grid gap-4">
                  <Image className="rounded-lg transition-all duration-300 hover:opacity-80 hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-5deg]" data-ai-hint="industrial site" src="https://placehold.co/400x600.png" alt="Project 1" width={400} height={600} />
                  <Image className="rounded-lg transition-all duration-300 hover:opacity-80 hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-5deg]" data-ai-hint="construction workers" src="https://placehold.co/400x300.png" alt="Project 2" width={400} height={300} />
                </div>
                <div className="grid gap-4">
                  <Image className="rounded-lg transition-all duration-300 hover:opacity-80 hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-5deg]" data-ai-hint="engineering blueprint" src="https://placehold.co/400x300.png" alt="Project 3" width={400} height={300} />
                  <Image className="rounded-lg transition-all duration-300 hover:opacity-80 hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-5deg]" data-ai-hint="renewable energy" src="https://placehold.co/400x600.png" alt="Project 4" width={400} height={600} />
                </div>
                <div className="grid gap-4">
                  <Image className="rounded-lg transition-all duration-300 hover:opacity-80 hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-5deg]" data-ai-hint="large machinery" src="https://placehold.co/400x600.png" alt="Project 5" width={400} height={600} />
                  <Image className="rounded-lg transition-all duration-300 hover:opacity-80 hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-5deg]" data-ai-hint="team meeting" src="https://placehold.co/400x300.png" alt="Project 6" width={400} height={300} />
                </div>
                <div className="grid gap-4">
                  <Image className="rounded-lg transition-all duration-300 hover:opacity-80 hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-5deg]" data-ai-hint="night facility" src="https://placehold.co/400x300.png" alt="Project 7" width={400} height={300} />
                  <Image className="rounded-lg transition-all duration-300 hover:opacity-80 hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-5deg]" data-ai-hint="aerial view construction" src="https://placehold.co/400x600.png" alt="Project 8" width={400} height={600} />
                </div>
              </div>
            </div>
          </section>

          <section id="pricing" className="py-16 md:py-24">
              <div className="container mx-auto px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Service Tiers</h2>
                      <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">Flexible engagement models to suit your project needs, from feasibility studies to full-turnkey EPCC.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto" style={{ perspective: '3000px' }}>
                      <Card className="flex flex-col bg-card transition-all duration-500 transform-style-3d hover:shadow-2xl hover:-translate-y-8 hover:rotate-x-[15deg] hover:rotate-y-[-15deg] hover:shadow-[0_60px_90px_-25px_rgba(0,0,0,0.5)]">
                          <CardHeader>
                              <CardTitle className="font-headline">Consultancy</CardTitle>
                              <CardDescription>Expert guidance and feasibility studies.</CardDescription>
                          </CardHeader>
                          <CardContent className="flex-grow">
                              <p className="text-4xl font-bold mb-4 font-headline">Project-Based</p>
                              <ul className="space-y-2 text-muted-foreground">
                                  <li>✓ Feasibility Studies</li>
                                  <li>✓ Front-End Engineering Design (FEED)</li>
                                  <li>✓ Project Management Consultancy</li>
                              </ul>
                          </CardContent>
                          <CardFooter>
                              <Button variant="outline" className="w-full">Get a Quote</Button>
                          </CardFooter>
                      </Card>
                      <Card className="flex flex-col border-primary shadow-2xl bg-card transition-all duration-500 transform-style-3d hover:shadow-2xl hover:-translate-y-8 hover:shadow-[0_60px_90px_-25px_rgba(0,0,0,0.5)]">
                          <CardHeader>
                              <CardTitle className="font-headline">Partial EPCC</CardTitle>
                              <CardDescription>Modular services for specific project phases.</CardDescription>
                          </CardHeader>
                          <CardContent className="flex-grow">
                              <p className="text-4xl font-bold mb-4 font-headline">Flexible Scope</p>
                              <ul className="space-y-2 text-muted-foreground">
                                  <li>✓ Engineering & Procurement</li>
                                  <li>✓ Construction Management</li>
                                  <li>✓ Commissioning & Start-up</li>
                              </ul>
                          </CardContent>
                          <CardFooter>
                              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Get a Quote</Button>
                          </CardFooter>
                      </Card>
                      <Card className="flex flex-col bg-card transition-all duration-500 transform-style-3d hover:shadow-2xl hover:-translate-y-8 hover:rotate-x-[-15deg] hover:rotate-y-[15deg] hover:shadow-[0_60px_90px_-25px_rgba(0,0,0,0.5)]">
                          <CardHeader>
                              <CardTitle className="font-headline">Full Turnkey</CardTitle>
                              <CardDescription>End-to-end project delivery.</CardDescription>
                          </CardHeader>
                          <CardContent className="flex-grow">
                              <p className="text-4xl font-bold mb-4 font-headline">Comprehensive</p>
                              <ul className="space-y-2 text-muted-foreground">
                                  <li>✓ Complete EPCC Lifecycle</li>
                                  <li>✓ Full Responsibility & Guarantees</li>
                                  <li>✓ Post-Commissioning Support</li>
                              </ul>
                          </CardContent>
                          <CardFooter>
                              <Button variant="outline" className="w-full">Get a Quote</Button>
                          </CardFooter>
                      </Card>
                  </div>
              </div>
          </section>


          <section id="testimonials" className="py-16 md:py-24 bg-secondary text-secondary-foreground">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">What Our Partners Say</h2>
              </div>
              <Carousel
                opts={{ align: "start", loop: true }}
                className="w-full max-w-4xl mx-auto"
              >
                <CarouselContent>
                  {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                      <div className="p-1 h-full" style={{ perspective: '3000px' }}>
                        <Card className="h-full bg-card transition-all duration-500 transform-style-3d hover:shadow-2xl hover:-translate-y-6 hover:rotate-x-[10deg] hover:rotate-y-[-10deg] hover:shadow-[0_50px_80px_-20px_rgba(0,0,0,0.4)] flex flex-col">
                          <CardContent className="p-6 flex flex-col items-center text-center flex-grow">
                            <Image
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              width={80}
                              height={80}
                              className="rounded-full mb-4 border-2 border-primary"
                              data-ai-hint="person portrait"
                            />
                            <p className="text-muted-foreground mb-4 italic flex-grow">"{testimonial.quote}"</p>
                            <div>
                                <p className="font-bold font-headline">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </section>

          <section id="partners" className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Valued Partners</h2>
                <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">Collaboration is at the heart of our success. We are proud to work with industry leaders.</p>
              </div>
              <div className="relative w-full overflow-hidden">
                <div className="flex animate-marquee">
                  {[...partners, ...partners].map((partner, index) => (
                    <div key={index} className="flex-shrink-0 w-[150px] mx-4 flex items-center justify-center">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={150}
                        height={60}
                        data-ai-hint="company logo"
                        className="transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="faq" className="py-16 md:py-24 bg-secondary text-secondary-foreground">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold font-headline">Frequently Asked Questions</h2>
                  <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto mt-2">
                    Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
                  </p>
              </div>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 items-start max-w-6xl mx-auto">
                <div className="flex flex-col gap-4">
                    <Accordion type="single" collapsible className="w-full">
                        {faqCol1.map((item, index) => (
                            <AccordionItem value={`item-1-${index}`} key={index}>
                                <AccordionTrigger className="font-headline text-lg text-left">{item.q}</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-left">
                                    {item.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                <div className="flex flex-col gap-4">
                    <Accordion type="single" collapsible className="w-full">
                        {faqCol2.map((item, index) => (
                            <AccordionItem value={`item-2-${index}`} key={index}>
                                <AccordionTrigger className="font-headline text-lg text-left">{item.q}</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-left">
                                    {item.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                <div className="md:col-span-2 flex justify-center mt-8">
                    <Image
                      src="https://placehold.co/600x400.png"
                      alt="FAQ Illustration"
                      width={500}
                      height={300}
                      className="rounded-lg shadow-lg"
                      data-ai-hint="questions answers"
                      />
                </div>
              </div>
            </div>
          </section>
          
          <section id="careers" className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Join Our Team</h2>
                <p className="text-muted-foreground md:text-lg max-w-3xl mx-auto">
                  At REKIND, you'll be part of a team that's not just building industrial plants, but shaping the future of energy and infrastructure. We are looking for passionate, talented individuals who are driven to make a tangible impact.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 max-w-6xl mx-auto">
                {companyValues.map((value) => (
                  <div key={value.title} className="text-center p-4">
                    <div className="flex justify-center items-center h-16 w-16 rounded-full bg-primary/10 mx-auto mb-4">{value.icon}</div>
                    <h3 className="text-xl font-headline font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </div>
                ))}
              </div>

              <div className="text-center mb-12">
                  <h3 className="text-2xl md:text-3xl font-bold font-headline">Featured Open Positions</h3>
                  <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto mt-2">Find your next career challenge and grow with us.</p>
              </div>

              <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mb-12 max-w-5xl mx-auto">
                {jobOpenings.map((job, index) => (
                  <Card key={index} className="bg-card hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <CardTitle className="font-headline">{job.title}</CardTitle>
                      <CardDescription className="flex items-center pt-1">
                        <MapPin className="w-4 h-4 mr-2" /> {job.location}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm">{job.description}</p>
                    </CardContent>
                    <CardFooter>
                       <Button variant="outline" className="w-full">Apply Now</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              <div className="text-center">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                      View All Open Positions <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
              </div>
            </div>
          </section>

          <section id="contact" className="py-16 md:py-24 bg-secondary text-secondary-foreground">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Get In Touch</h2>
                <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">Have a project in mind or want to learn more? Let's talk.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
                  <Card className="bg-card text-card-foreground">
                    <CardHeader>
                      <CardTitle className="font-headline">Send us a Message</CardTitle>
                      <CardDescription>We'll get back to you as soon as possible.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <Input placeholder="Your Name" />
                          <Input type="email" placeholder="Your Email" />
                        </div>
                        <Input placeholder="Subject" />
                        <Textarea placeholder="Your Message" rows={6} />
                        <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Send Message</Button>
                      </form>
                    </CardContent>
                  </Card>
                  <div className="space-y-8">
                      <div>
                          <h3 className="text-2xl font-bold font-headline mb-4">Contact Information</h3>
                          <div className="space-y-4 text-muted-foreground">
                              <div className="flex items-start">
                                  <MapPin className="w-6 h-6 mr-4 text-primary mt-1" />
                                  <div>
                                      <p className="font-semibold text-foreground">REKIND Head Office</p>
                                      <p>Jl. Jend. Gatot Subroto Kav. 56, Jakarta Selatan, Indonesia</p>
                                  </div>
                              </div>
                              <div className="flex items-center">
                                  <Phone className="w-6 h-6 mr-4 text-primary" />
                                  <p>(+62) 21 798 8777</p>
                              </div>
                              <div className="flex items-center">
                                  <Mail className="w-6 h-6 mr-4 text-primary" />
                                  <p>info@rekind.co.id</p>
                              </div>
                          </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold font-headline mb-4">Our Location</h3>
                        <Image src="https://placehold.co/600x400.png" width={600} height={400} alt="Company Location" className="rounded-lg shadow-md" data-ai-hint="map location" />
                      </div>
                  </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
