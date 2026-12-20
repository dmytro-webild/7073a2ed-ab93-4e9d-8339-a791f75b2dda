import HeroDrift from "@/components/sections/hero/HeroDrift";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="Akshay Jain"
        label="Initializing 360° marketing system"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="The 360° marketer."
          description="Strategy, creative and execution across the whole funnel, from first glance to final sale."
          tags={[
            "360° Strategy",
            "Full Funnel System",
            "Indore, India"
          ]}
          primaryButton={{
            text: "See the system",
            href: "#services"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Capabilities"
          title="One person. Every angle."
          items={[
            {
              title: "Strategy",
              description: "Defining the roadmap and business objectives.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-people-collaborating-meeting_23-2148826947.jpg",
              imageAlt: "Young people collaborating at meeting",
              href: "#model"
            },
            {
              title: "Brand",
              description: "Building long-term equity and identity.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-boards-mdf-material_23-2149418522.jpg",
              imageAlt: "Top view on boards of mdf material",
              href: "#model"
            },
            {
              title: "Creative",
              description: "Crafting high-impact visual stories.",
              imageSrc: "https://img.b2bpic.net/free-photo/explosive-art-creation-tablet_23-2152014658.jpg",
              imageAlt: "Explosive art creation on tablet",
              href: "#model"
            },
            {
              title: "Execution",
              description: "Delivering end-to-end full-funnel marketing campaigns.",
              imageSrc: "https://img.b2bpic.net/free-photo/research-analysis-ideas-strategy-information-concept_53876-123886.jpg",
              imageAlt: "Research Analysis Ideas Strategy Information Concept",
              href: "#model"
            }
          ]}
          linkText="See frameworks"
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Full-Funnel System"
          title="Transforming consumer insights into scalable brand performance."
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="The frameworks behind the work."
          description="Proven frameworks applied to real business challenges across the full funnel."
          note="Framework lens applied to each case study."
          hint="Scroll to inspect"
          touchHint="Tap to flip card"
          primaryButton={{
            text: "Get in touch",
            href: "#contact"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="Engagement"
          title="Tailored engagement models for your brand"
          items={[
            {
              title: "Strategic Audit",
              price: "Custom",
              period: "per project",
              description: "Comprehensive evaluation of your existing marketing funnel and positioning framework.",
              features: [
                "Full funnel breakdown",
                "Positioning framework review",
                "Growth roadmap"
              ],
              button: {
                text: "Get in touch",
                href: "#contact"
              }
            },
            {
              title: "Campaign Execution",
              price: "Custom",
              period: "per campaign",
              description: "End-to-end design, trade activation, and multi-channel campaign deployment.",
              features: [
                "Creative strategy and copy",
                "Trade and guerrilla assets",
                "Launch management"
              ],
              button: {
                text: "Get in touch",
                href: "#contact"
              }
            },
            {
              title: "Full 360° Retainer",
              price: "Custom",
              period: "monthly",
              description: "Complete marketing system management from insight and strategy to execution.",
              features: [
                "Full funnel management",
                "Digital and trade marketing",
                "System optimization"
              ],
              button: {
                text: "Get in touch",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Client Impact"
          title="Strategic impact across execution"
          items={[
            {
              quote: "Akshay structured our complete 7Ps framework for Cavora, aligning product, price, and packaging into a clear market launch.",
              name: "Megan Brooks",
              role: "Founder, Consumer Brand",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-stylish-pretty-young-woman-look-professional-cross-hands-chest-smiling-confident-camera-wear-glasses-standing-near-reception-office-hall-discuss-business_197531-22165.jpg",
              imageAlt: "Close-up portrait of stylish pretty young woman, look professional, cross hands chest and smiling confident camera, wear glasses, standing near reception or office hall, discuss business."
            },
            {
              quote: "The giant shopping bag installation at Phoenix Citadel delivered immediate footfall and unforgettable brand visibility.",
              name: "Callum Graham",
              role: "Retail Marketing Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-businessman-standing-office_23-2147899580.jpg",
              imageAlt: "Portrait of a happy businessman standing in office"
            },
            {
              quote: "His virtual expo journey for Dainik Bhaskar transformed visitor navigation using a structured AIDA conversion model.",
              name: "Grace Hughes",
              role: "CMO, Media Group",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-confident-businesswoman-smiling_23-2148452708.jpg",
              imageAlt: "Portrait of confident businesswoman smiling"
            },
            {
              quote: "Akshay built our full-funnel digital strategy for Aditya Developers, connecting awareness directly to qualified sales leads.",
              name: "Ryan Kelly",
              role: "Commercial Strategy Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/studio-portrait-serious-plump-male-eyeglasses-grey-background_613910-13573.jpg",
              imageAlt: "Studio portrait of serious plump male in eyeglasses over grey background."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Let's connect."
          namePlaceholder="Your name"
          emailPlaceholder="Your email"
          buttonText="Get in touch"
          successText="Thank you. I will reply to your email shortly."
          errorText="Please enter a valid email address so I can reply."
          sendingText="Sending..."
          sendErrorText="Could not send, please try again."
        />
      </div>
    </>
  );
}
