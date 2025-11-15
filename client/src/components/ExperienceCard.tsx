import { Star, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Experience } from "@shared/schema";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const rating = parseFloat(experience.rating);

  return (
    <Card className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={experience.image}
          alt={experience.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          data-testid={`img-experience-${experience.id}`}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category Badge */}
        <div className="mb-3">
          <span 
            className="inline-block text-xs font-semibold text-primary uppercase tracking-wide"
            data-testid={`text-category-${experience.id}`}
          >
            {experience.category}
          </span>
        </div>

        {/* Title */}
        <h3 
          className="text-xl font-bold text-card-foreground mb-2 line-clamp-2"
          data-testid={`text-title-${experience.id}`}
        >
          {experience.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 mb-3 text-muted-foreground">
          <MapPin className="w-4 h-4" aria-hidden="true" />
          <span 
            className="text-sm"
            data-testid={`text-location-${experience.id}`}
          >
            {experience.location}
          </span>
        </div>

        {/* Description */}
        <p 
          className="text-base text-muted-foreground mb-4 line-clamp-2"
          data-testid={`text-description-${experience.id}`}
        >
          {experience.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
            <span 
              className="font-semibold text-card-foreground"
              data-testid={`text-rating-${experience.id}`}
            >
              {rating.toFixed(1)}
            </span>
          </div>
          <span 
            className="text-sm text-muted-foreground"
            data-testid={`text-reviews-${experience.id}`}
          >
            ({experience.reviewCount.toLocaleString()} reviews)
          </span>
        </div>
      </div>
    </Card>
  );
}
