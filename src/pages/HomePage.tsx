import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import JewelryCollectionShowcase from "@/components/sections/product/JewelryCollectionShowcase";
import MetricsMechanicalHeart from "@/components/sections/metrics/MetricsMechanicalHeart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import SkewMarqueeCta from "@/components/sections/cta/SkewMarqueeCta";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import { PARTICLE_SETS } from "@/components/kit/particleShapes";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/ring-diamond/model.84fab1a6de5f.glb"
        scale={1.44}
      />

      <ParticleYardStage set={PARTICLE_SETS.abstract} />

      <LoaderRingProgress />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero" data-particle="hero">
        <HeroWordmarkDial
          title="MONTAUREL"
          modelPose={{ ry: 20, rx: -10, radius: 7, scale: 1.1 }}
          colorLabel="Craft"
          items={[
            {
              name: "Solid 925 Sterling"
            },
            {
              name: "VVS1 Moissanite"
            },
            {
              name: "GRA Certified"
            }
          ]}
          modelLabel="Collection"
          model="MT-925"
          introDelay={2.6}
          media="model"
          productImageAlt="Moissanite diamond ring in 925 sterling silver"
        />
      </div>

      <div id="collection" data-webild-section="JewelryCollectionShowcase" data-webild-section-id="JewelryCollectionShowcase-1" data-section="collection" data-particle="overview">
        <JewelryCollectionShowcase />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions" data-particle="overview">
        <AboutBigTypeStack
          title="PURE 925"
          lines={[
            "brilliant",
            "solitaire",
            "sterling",
            "jewels"
          ]}
          items={[
            {
              title: "Unmatched Refractive Fire",
              description: "Engineered with a higher refractive index than traditional diamonds, delivering extraordinary brilliance and fire set in solid 925 sterling silver."
            },
            {
              title: "Honest & Fair Pricing",
              description: "Direct-to-client pricing with no middleman inflation, backed by GRA laboratory certification, free global shipping, and 30-day refunds."
            }
          ]}
          model={{
            rx: -25,
            ry: 210,
            scale: 0.95,
            explode: 0.15
          }}
          media="model"
          productImageAlt="Moissanite solitaire necklace in 925 sterling silver"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts" data-particle="scan">
        <ProductPartsLedger
          label="Specs"
          title="Details"
          items={[
            {
              title: "Base Metal",
              type: "Material",
              value: "Solid 925 Silver"
            },
            {
              title: "Gemstone",
              type: "Stone Type",
              value: "Lab Moissanite"
            },
            {
              title: "Stone Color & Clarity",
              type: "Grade",
              value: "D Color / VVS1"
            },
            {
              title: "Refractive Index",
              type: "Fire Rating",
              value: "2.65 - 2.69"
            },
            {
              title: "Mohs Hardness",
              type: "Durability",
              value: "9.25 Rating"
            },
            {
              title: "Lab Report",
              type: "Quality",
              value: "GRA Specs Certified"
            },
            {
              title: "Stud Earrings",
              type: "Collection",
              value: "Solitaire Setting"
            },
            {
              title: "Solitaire Necklace",
              type: "Collection",
              value: "Pendant Style"
            },
            {
              title: "Tennis Bracelet",
              type: "Collection",
              value: "Line Setting"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.85,
            explode: 0.35
          }}
          media="model"
          productImageAlt="Moissanite stud earrings in 925 sterling silver"
        />
      </div>

      <div id="marquee" data-webild-section="SkewMarqueeCta" data-webild-section-id="SkewMarqueeCta-1" data-section="marquee" data-particle="ambient">
        <SkewMarqueeCta text="MONTAUREL • 925 STERLING SILVER • MOISSANITE BRILLIANCE" />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene data-particle="ambient">
        <MetricsMechanicalHeart
          titleMuted="Why"
          title="Montaurel"
          items={[
            {
              label: "925 Silver Base",
              value: "Hypoallergenic, tarnish-resistant sterling silver setting holding D-color VVS1 clarity gemstones."
            },
            {
              label: "GRA Certified",
              value: "Precision cut moissanite stones engineered for maximum refractive index and brilliance."
            }
          ]}
          counterFrom={0}
          counterTo={30}
          counterSuffix="d"
          tone="dark"
          model={[
            {
              ry: 45,
              rx: -20,
              radius: 6,
              scale: 0.8,
              explode: 0,
              sm: { y: -0.4 }
            },
            {
              ry: 180,
              rx: -35,
              radius: 6,
              scale: 0.8,
              explode: 0,
              sm: { y: -0.4 }
            }
          ]}
          media="model"
          productImageAlt="Moissanite jewelry pieces in 925 sterling silver"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials" data-particle="close">
        <TestimonialAxisCounter
          items={[
            {
              quote: "The brilliance and fire of the moissanite tennis bracelet is breathtaking. Superior to diamonds at a fraction of the cost.",
              name: "Sophia V.",
              role: "Verified Collector"
            },
            {
              quote: "Crafted to perfection. The solid 925 sterling setting feels heavy, luxury-grade, and timeless.",
              name: "Michael R.",
              role: "Jewelry Enthusiast"
            },
            {
              quote: "The solitaire necklace catches light from every angle. I receive compliments every single day.",
              name: "Elena M.",
              role: "Daily Wearer"
            },
            {
              quote: "Fast global shipping, official GRA certificates included, and unmatched brilliance.",
              name: "David L.",
              role: "Verified Customer"
            }
          ]}
          model={{
            ry: 270,
            rx: -15,
            radius: 7,
            scale: 0.85
          }}
          media="model"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq" data-particle="ambient">
        <FaqTrackedRows
          title="Questions"
          items={[
            {
              question: "What metals do you use in your jewelry?",
              answer: "We work exclusively with solid 925 sterling silver, guaranteed nickel-free and hypoallergenic for daily luxury wear."
            },
            {
              question: "Are Montaurel moissanite stones certified?",
              answer: "Yes, select pieces include official GRA laboratory report certificates verifying D color, VVS1 clarity, and precision cut specs."
            },
            {
              question: "How does moissanite compare to diamonds?",
              answer: "Moissanite has a higher refractive index (2.65) and fire dispersion than diamond, offering superior sparkle and 9.25 Mohs hardness for exceptional durability."
            },
            {
              question: "What is your refund and return policy?",
              answer: "We back every order with a 30-day money-back guarantee and free return shipping."
            },
            {
              question: "How long does global shipping take?",
              answer: "All orders are processed within 24 hours with free tracked express delivery arriving in 3 to 5 business days worldwide."
            }
          ]}
          model={{
            rx: -10,
            ry: 320,
            radius: 8,
            scale: 0.85,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="model"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact" data-particle="close">
        <ContactAnchorDetails
          title="Contact Us"
          model={{
            ry: 360,
            rx: -15,
            radius: 6,
            scale: 0.8
          }}
          media="model"
          details={[
            {
              label: "Email",
              value: "hello@example.com",
              href: "#contact"
            },
            {
              label: "Hours",
              value: "Mon to Fri, 09:00 to 18:00"
            },
            {
              label: "Shipping",
              value: "Free global tracked delivery"
            },
            {
              label: "Returns",
              value: "30-day hassle-free refunds"
            }
          ]}
          nameLabel="Your Name"
          emailLabel="Email Address"
          messageLabel="Your Message"
          submitText="Send Message"
          successText="Thank you. We will reply within one working day."
          sendingText="Sending..."
          errorText="Something went wrong. Please try again."
        />
      </div>
    </>
  );
}
