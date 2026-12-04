
import Hero from "@/components/hero/Hero";
import AboutOffice from "@/components/about/AboutOffice";
import Services from "@/components/services/Services";
import ContactFooter from "@/components/footer/ContactFooter";


export default function Home() {
  return (
    <main>
      <Hero />
      <AboutOffice />
      <Services />
      <ContactFooter />
    </main>
  );
}
