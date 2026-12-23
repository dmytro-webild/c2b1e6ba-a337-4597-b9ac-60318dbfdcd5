import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import MetricsMechanicalHeart from "@/components/sections/metrics/MetricsMechanicalHeart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/ring-diamond/model.84fab1a6de5f.glb"
        scale={1.44}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="MT 925"
          modelPose={{}}
          colorLabel="Metal"
          items={[
            {
              name: "925 Sterling"
            }
          ]}
          modelLabel="Series"
          model="M-925"
          introDelay={2.6}
          media="image"
          productImageAlt="Moissanite tennis bracelet in 925 sterling silver with box clasp, on white"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NsHTFLubLCHGw6q559DBIwyjgc/site/73e6682b-91ad-4d98-8ccd-2364f64ae493.webp"
        />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions">
        <AboutBigTypeStack
          title="PURE 925"
          lines={[
            "pure",
            "brilliant",
            "sterling",
            "fire"
          ]}
          items={[
            {
              title: "Honest Craft",
              description: "Every piece is described exactly as it is, with no borrowed names and no inflated claims."
            },
            {
              title: "Curated Line",
              description: "We keep the collection short on purpose, so each piece can be chosen with care, priced fairly, and backed by free shipping and a 30-day refund."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NsHTFLubLCHGw6q559DBIwyjgc/site/dfc28e17-3ec4-409b-adf5-78509aa2e9a3.webp"
          productImageAlt="Moissanite solitaire necklace, round stone in a four-prong setting on a 925 sterling silver chain"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="Specs"
          title="Details"
          items={[
            {
              title: "Base Metal",
              type: "Material",
              value: "925 Silver"
            },
            {
              title: "Stone Type",
              type: "Gemstone",
              value: "Moissanite"
            },
            {
              title: "Stone Cut",
              type: "Finish",
              value: "Brilliant"
            },
            {
              title: "Hardness",
              type: "Rating",
              value: "9.25 Mohs"
            },
            {
              title: "Cert Report",
              type: "Quality",
              value: "GRA Specs"
            },
            {
              title: "Stud Earrings",
              type: "Pricing",
              value: "From $99"
            },
            {
              title: "Fine Chain",
              type: "Pricing",
              value: "From $119"
            },
            {
              title: "Tennis Bracelet",
              type: "Pricing",
              value: "From $189"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NsHTFLubLCHGw6q559DBIwyjgc/site/3bc12a6e-110f-41b6-87be-fb9d0ef5914f.webp"
          productImageAlt="Pair of round moissanite stud earrings in 925 sterling silver, four-prong setting"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene>
        <MetricsMechanicalHeart
          titleMuted="Why"
          title="Montaurel"
          items={[
            {
              label: "925 Silver Base",
              value: "Solid 925 sterling silver setting featuring D color stones with VVS1 clarity."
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
              ry: 342,
              rx: -36,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            },
            {
              ry: 360,
              rx: -54,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            }
          ]}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NsHTFLubLCHGw6q559DBIwyjgc/site/b9538047-aac1-4c83-a8dd-c1fb8bb0dce7.webp"
          productImageAlt="Pair of round moissanite stud earrings with gold-tone four-prong setting"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "The fire and brilliance are unmatched for the price.",
              name: "Sarah J.",
              role: "Collector"
            },
            {
              quote: "A single row of D color stones that catches light beautifully.",
              name: "Michael R.",
              role: "Gift buyer"
            },
            {
              quote: "Simple enough to wear every day, bright enough to notice from across the room.",
              name: "Emily K.",
              role: "Daily wearer"
            },
            {
              quote: "No inflated claims, just pure quality.",
              name: "David L.",
              role: "Engaged customer"
            },
            {
              quote: "Each stone is cut for brilliance, catches light like a diamond.",
              name: "Chloe M.",
              role: "Jewelry enthusiast"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="Questions"
          items={[
            {
              question: "What metal do you use?",
              answer: "We work exclusively with solid 925 sterling silver."
            },
            {
              question: "Are your stones certified?",
              answer: "Yes, our stones are selected for their cut, fire, and brilliance, with GRA certification for select pieces."
            },
            {
              question: "What is your refund policy?",
              answer: "We back every piece with a 30-day refund policy."
            },
            {
              question: "How does moissanite compare to diamond?",
              answer: "Moissanite delivers exceptionally higher fire, brilliance, and refractive index than diamond while offering superior durability for daily wear in 925 sterling silver settings."
            },
            {
              question: "How long does shipping take?",
              answer: "Every order is packaged securely with tracking included. Standard shipping delivers your jewelry within three to five business days."
            }
          ]}
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Contact Us"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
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
