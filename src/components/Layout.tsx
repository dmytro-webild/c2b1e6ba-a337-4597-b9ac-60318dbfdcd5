import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="deep" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="Montaurel"
          button={{
            text: "Explore Collection",
            href: "#collection"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="deep" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmark
          title="Montaurel"
          media="image"
          fit
          columns={[
            {
              title: "Collection",
              links: [
                {
                  text: "Explore Collection",
                  href: "#collection"
                },
                {
                  text: "Moissanite Essentials",
                  href: "#parts"
                },
                {
                  text: "Why Moissanite",
                  href: "#metrics"
                },
                {
                  text: "Our Craftsmanship",
                  href: "#editions"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Client Reviews",
                  href: "#testimonials"
                },
                {
                  text: "Questions & Answers",
                  href: "#faq"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Email us",
                  href: "#contact"
                },
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Facebook",
                  href: "#"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 Montaurel",
              href: "#hero"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
