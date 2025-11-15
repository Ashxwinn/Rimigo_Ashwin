import { useState } from "react";
import { MapPin, Calendar, Users, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@assets/generated_images/Hero_background_tropical_beach_211f0594.png";

export function Hero() {
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");
  const { toast } = useToast();

  const handleSearch = () => {
    if (!destination && !dates && !guests) {
      toast({
        title: "Search criteria needed",
        description: "Please enter at least one search criterion to find experiences.",
        variant: "destructive",
      });
      return;
    }

    // Scroll to experiences section with search context
    const experiencesSection = document.getElementById('featured-experiences');
    if (experiencesSection) {
      experiencesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      experiencesSection.focus({ preventScroll: true });
      
      toast({
        title: "Searching experiences...",
        description: `Finding the best experiences${destination ? ` in ${destination}` : ''}${dates ? ` for ${dates}` : ''}${guests ? ` for ${guests}` : ''}.`,
      });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Serene tropical beach at sunset"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Headline */}
        <h1 
          className="font-display text-white text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight"
          data-testid="text-hero-headline"
        >
          Discover Your Next Adventure
        </h1>

        {/* Subheadline */}
        <p 
          className="text-white/90 text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-medium"
          data-testid="text-hero-subheadline"
        >
          Curated travel experiences from local experts worldwide
        </p>

        {/* Search Bar */}
        <div className="max-w-5xl mx-auto mb-8">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              {/* Destination Input */}
              <div className="flex-1">
                <label htmlFor="destination" className="sr-only">
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
                  <input
                    id="destination"
                    type="text"
                    placeholder="Where to?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full h-14 pl-14 pr-6 rounded-xl border-0 bg-muted/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-base"
                    data-testid="input-destination"
                  />
                </div>
              </div>

              {/* Dates Input */}
              <div className="flex-1">
                <label htmlFor="dates" className="sr-only">
                  Travel Dates
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
                  <input
                    id="dates"
                    type="text"
                    placeholder="Add dates"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                    className="w-full h-14 pl-14 pr-6 rounded-xl border-0 bg-muted/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-base"
                    data-testid="input-dates"
                  />
                </div>
              </div>

              {/* Guests Input */}
              <div className="flex-1">
                <label htmlFor="guests" className="sr-only">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
                  <input
                    id="guests"
                    type="text"
                    placeholder="Add guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full h-14 pl-14 pr-6 rounded-xl border-0 bg-muted/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-base"
                    data-testid="input-guests"
                  />
                </div>
              </div>

              {/* Search Button */}
              <div className="md:flex-shrink-0">
                <Button
                  size="lg"
                  onClick={handleSearch}
                  className="w-full md:w-auto h-14 px-8 rounded-xl text-lg font-semibold"
                  data-testid="button-search"
                >
                  <Search className="w-5 h-5 mr-2" aria-hidden="true" />
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Primary CTA */}
        <Button
          size="lg"
          variant="outline"
          className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 h-14 px-8 rounded-full text-lg font-semibold"
          data-testid="button-explore"
          onClick={() => {
            const experiencesSection = document.getElementById('featured-experiences');
            if (experiencesSection) {
              experiencesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              // Focus the section for accessibility
              experiencesSection.focus({ preventScroll: true });
            }
          }}
        >
          Explore Experiences
        </Button>
      </div>
    </section>
  );
}
