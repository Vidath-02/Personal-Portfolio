import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Testimonials from "@/components/sections/Testimonials";
import Certificates from "@/components/sections/Certificates";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";
import { ParticleField } from "@/components/ui/FloatingShape";
import {
  fetchProfile,
  fetchProjects,
  fetchExperience,
  fetchSkills,
  fetchTestimonials,
} from "@/lib/api";

export default async function Home() {
  const [profile, projects, experienceData, skills, testimonials] =
    await Promise.all([
      fetchProfile(),
      fetchProjects(),
      fetchExperience(),
      fetchSkills(),
      fetchTestimonials(),
    ]);

  return (
    <>
      <ParticleField />
      <Navbar />
      <main className="relative z-10">
        <Hero profile={profile} />
        <About profile={profile} />
        <Experience data={experienceData} />
        <Projects projects={projects} />
        <TechStack skills={skills} />
        <Testimonials testimonials={testimonials} />
        <Certificates />
        <Resume profile={profile} />
        <Contact />
      </main>
      <Footer profile={profile} />
      <ScrollToTop />
    </>
  );
}
