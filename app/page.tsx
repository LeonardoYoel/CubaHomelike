import { HeroSearch } from "@/components/hero-search"
import { FeaturedAccommodations } from "@/components/featured-accommodations"
import { ExperiencesSection } from "@/components/experiences-section"
import { TransportSection } from "@/components/transport-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { PopularDestinations } from "@/components/popular-destinations"

export default function HomePage() {
  return (
    <>
      <HeroSearch />
      <FeaturedAccommodations />
      <ExperiencesSection />
      <TransportSection />
      <PopularDestinations />
      <WhyChooseUs />
    </>
  )
}
