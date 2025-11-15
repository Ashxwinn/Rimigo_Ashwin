import { useQuery } from "@tanstack/react-query";
import { Hero } from "@/components/Hero";
import { FeaturedExperiences } from "@/components/FeaturedExperiences";
import { WhyRimigo } from "@/components/WhyRimigo";
import { Footer } from "@/components/Footer";
import type { Experience } from "@shared/schema";

export default function Home() {
  const { data: experiences, isLoading } = useQuery<Experience[]>({
    queryKey: ["/api/experiences"],
  });

  return (
    <div className="min-h-screen scroll-smooth">
      <Hero />
      <FeaturedExperiences experiences={experiences} isLoading={isLoading} />
      <WhyRimigo />
      <Footer />
    </div>
  );
}
