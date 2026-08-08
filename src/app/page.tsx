import Header from "@/components/Header";
import Hero from "@/components/Hero";
import {
  About,
  Audiences,
  Clients,
  ContactOptions,
  EnquiryForm,
  FloatingActions,
  HelpfulPaths,
  HeroSupport,
  Insights,
  Projects,
  Services,
  SiteFooter,
  Stats,
  Testimonials,
} from "@/components/Sections";

export default function Home() {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <HeroSupport />
        <Services />
        <Stats />
        <About />
        <Clients />
        <Audiences />
        <Projects />
        <ContactOptions />
        <HelpfulPaths />
        <Testimonials />
        <Insights />
        <EnquiryForm />
      </main>
      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
