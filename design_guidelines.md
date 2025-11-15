# Rimigo Landing Page Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Airbnb (hospitality/travel), SaltInOurHair (travel aesthetic), and Japanese minimalism to create a serene, wanderlust-inducing experience that prioritizes visual storytelling and emotional connection.

## Core Design Principles
1. **Visual-First Storytelling**: Large, immersive imagery that transports users
2. **Breathing Room**: Generous whitespace creates premium feel and reduces cognitive load
3. **Effortless Discovery**: Clear hierarchy guides users from inspiration to action
4. **Trust Through Beauty**: Polished design builds confidence in platform quality

---

## Typography System

**Font Families** (via Google Fonts):
- **Primary**: "Inter" (400, 500, 600, 700) - UI, body text, buttons
- **Display**: "Playfair Display" (600, 700) - Hero headlines, section titles

**Type Scale**:
- Hero Headline: 4xl - 6xl (56-72px desktop, 32-48px mobile)
- Hero Subheadline: xl - 2xl (20-28px desktop, 18-20px mobile)
- Section Headers: 3xl - 4xl (36-48px desktop, 28-36px mobile)
- Card Titles: lg - xl (18-24px)
- Body Text: base - lg (16-18px)
- UI Labels: sm - base (14-16px)

**Typography Hierarchy**:
- Headlines: Display font, bold weight, generous letter-spacing (-0.02em)
- Subheadlines: Primary font, medium weight, comfortable line-height (1.5)
- Body: Primary font, regular weight, optimized for readability (1.6 line-height)

---

## Layout & Spacing System

**Tailwind Spacing Units**: Consistently use **4, 6, 8, 12, 16, 20, 24, 32** for predictable rhythm

**Container Strategy**:
- Full-width sections: `w-full` with inner `max-w-7xl mx-auto px-6 lg:px-8`
- Content sections: `max-w-6xl`
- Text content: `max-w-3xl` for optimal readability

**Vertical Rhythm**:
- Section padding: `py-16 md:py-24 lg:py-32`
- Component spacing: `gap-8 md:gap-12`
- Card padding: `p-6 md:p-8`

---

## Page Structure & Sections

### 1. Hero Section (100vh)
**Layout**: Full-viewport immersive entry point
- **Background**: Large, high-quality travel photography (peaceful beach, mountain vista, or serene temple)
- **Content Positioning**: Centered vertically and horizontally
- **Headline**: "Discover Your Next Adventure" (Display font, massive scale)
- **Subheadline**: "Curated travel experiences from local experts worldwide"
- **Search Bar**: Prominent, elevated card positioned below headline
- **CTA**: Primary "Explore Experiences" button beneath search

**Search Bar Component**:
- Elevated card design with subtle shadow
- Three input fields side-by-side (desktop) / stacked (mobile)
- Fields: Destination (location icon) | Dates (calendar icon) | Guests (person icon)
- Large search button on right side with search icon
- Generous padding (p-8), rounded corners (rounded-2xl)
- Glass morphism effect with backdrop blur for buttons on image

### 2. Featured Experiences Section
**Layout**: Grid showcase of curated experiences
- Section Header: "Featured Experiences" + short subtitle
- Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` (6 cards total)
- Card spacing: `gap-8`

**Experience Card Design**:
- Aspect ratio: 4:3 for image
- Image: Full-width, rounded-t-2xl, object-cover
- Content padding: p-6
- Title: Bold, lg text
- Description: 2-3 lines, text-base, muted
- Rating: Star icons + numerical rating (4.8) + review count
- Hover: Subtle lift (translate-y-[-4px]), shadow enhancement
- Border radius: rounded-2xl for entire card

### 3. Why Rimigo Section
**Layout**: Icon-benefit grid showcasing value propositions
- Section Header: "Why Choose Rimigo" centered
- Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` (4 benefits)
- Center-aligned content within each benefit

**Benefit Card Structure**:
- Icon container: Large (w-16 h-16), rounded-full, centered
- Icon: From Heroicons (outline style)
- Title: font-semibold, text-xl, mt-6
- Description: text-base, mt-2, max-w-xs

**Benefit Topics**:
1. "Expert Curated" - Handpicked experiences
2. "Best Price Guarantee" - Competitive pricing
3. "24/7 Support" - Always available help
4. "Secure Booking" - Protected transactions

### 4. Social Proof Section
**Layout**: Testimonial showcase
- Section Header: "Loved by Travelers Worldwide"
- Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` (3 testimonials)
- Each testimonial: Quote + star rating + traveler photo + name + location

### 5. Footer
**Layout**: Comprehensive sitemap in multi-column format
- Container: Full-width with inner max-w-7xl
- Grid: `grid-cols-2 md:grid-cols-4` for link columns
- Columns: Destinations, Experiences, Company, Support
- Bottom bar: Copyright, legal links, social icons
- Spacing: py-16, generous gap-12 between columns
- Social icons: Right-aligned, using Font Awesome or Heroicons

---

## Component Library

**Buttons**:
- Primary: Large padding (px-8 py-4), rounded-full, font-semibold, text-lg
- Secondary: Outlined variant, same sizing
- Icon buttons: Circular, p-3, centered icon

**Cards**:
- Standard elevation: shadow-lg
- Hover elevation: shadow-2xl
- Border radius: rounded-2xl
- Overflow: hidden for image containment

**Input Fields**:
- Height: h-14 for comfortable touch targets
- Padding: px-6
- Border radius: rounded-xl
- Focus states: ring-2 with offset
- Icon positioning: Absolute left, pl-14 for text

**Icons**:
- Source: Heroicons (outline style for consistency)
- Sizes: w-5 h-5 (UI), w-6 h-6 (cards), w-8 h-8 (features)

---

## Images Strategy

**Hero Image**:
- Placement: Full-width background of hero section
- Type: Serene travel destination (Japanese garden, tropical beach, mountain landscape)
- Treatment: Subtle overlay (dark overlay at 30% opacity) for text readability
- Quality: High-resolution, professionally shot, evokes wanderlust

**Experience Card Images**:
- 6 diverse travel experiences: cultural tours, adventure activities, culinary experiences, nature excursions
- Aspect ratio: Consistent 4:3
- Quality: Professional photography showcasing activities

**Image Loading**:
- Implement lazy loading for performance
- Use placeholder blur technique during load

---

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px - Single column layouts, stacked search inputs
- Tablet: 768px - 1024px - 2-column grids, side-by-side search
- Desktop: > 1024px - 3-4 column grids, full layout

**Mobile Adaptations**:
- Hero: Reduce headline size, stack search inputs vertically
- Cards: Full-width with vertical scroll
- Footer: 2-column grid, stack on smallest screens

---

## Accessibility Standards

- Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`
- All images: Descriptive alt text
- Form inputs: Explicit labels (visually hidden if needed)
- Focus indicators: Visible ring-2 on interactive elements
- Keyboard navigation: Full support for all interactions
- ARIA labels: For icon-only buttons and interactive elements
- Color contrast: Ensure AA compliance minimum

---

## Animation Guidelines

**Use Sparingly**:
- Card hover: Subtle lift (0.3s ease-out)
- Button hover: Scale 1.02 (0.2s)
- Page load: Subtle fade-in for hero content (0.6s)
- Scroll reveals: Gentle fade-up for sections (optional, if using Framer Motion)

**Performance**:
- Use CSS transforms (not position properties)
- Limit simultaneous animations
- Reduce motion for accessibility preferences

---

This design creates a premium, trust-inducing travel platform that balances visual appeal with usability, guiding users naturally from inspiration to booking action.