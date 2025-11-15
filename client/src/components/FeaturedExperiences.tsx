import { ExperienceCard } from "./ExperienceCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { Experience } from "@shared/schema";

interface FeaturedExperiencesProps {
  experiences?: Experience[];
  isLoading?: boolean;
}

export function FeaturedExperiences({ experiences = [], isLoading = false }: FeaturedExperiencesProps) {
  return (
    <section 
      id="featured-experiences" 
      tabIndex={-1}
      className="py-16 md:py-24 lg:py-32 bg-background outline-none"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight"
            data-testid="text-featured-headline"
          >
            Featured Experiences
          </h2>
          <p 
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-featured-subheadline"
          >
            Handpicked adventures curated by local experts for unforgettable moments
          </p>
        </div>

        {/* Experience Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-4" data-testid={`skeleton-experience-card-${i}`}>
                <Skeleton className="aspect-[4/3] w-full rounded-2xl" data-testid={`skeleton-experience-image-${i}`} />
                <Skeleton className="h-4 w-3/4" data-testid={`skeleton-experience-title-${i}`} />
                <Skeleton className="h-4 w-1/2" data-testid={`skeleton-experience-subtitle-${i}`} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="experiences-grid">
            {experiences.map((experience) => (
              <div key={experience.id} data-testid={`experience-card-${experience.id}`}>
                <ExperienceCard experience={experience} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
