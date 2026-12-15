import { FeaturedSection } from "@/components/home/featured-section"
import { FooterSection } from "@/components/home/footer-section"
import { HeroSection } from "@/components/home/hero-section"
import { HowItWorksSection } from "@/components/home/how-it-works"
import { MotionProvider } from "@/components/home/motion-helpers"
import { WhyChooseSection } from "@/components/home/why-choose-section"

export default function Page() {
  return (
    <MotionProvider>
      <HeroSection />
      <FeaturedSection />
      <WhyChooseSection />
      <HowItWorksSection />
      <FooterSection />
    </MotionProvider>
  )
}
