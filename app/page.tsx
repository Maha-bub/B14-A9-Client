import { FeaturedSection } from "@/components/home/featured-section"
import { FooterSection } from "@/components/home/footer-section"
import { HeroSection } from "@/components/home/hero-section"
import { HowItWorksSection } from "@/components/home/how-it-works"

export default function Page() {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <HowItWorksSection />
      <FooterSection />
    </>
  )
}
