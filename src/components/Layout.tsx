import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="ReviewEats"
          cta={{
            text: "Explore Reviews",
            href: "#pricing"
          }}
          logoSrc="https://storage.googleapis.com/webild/users/user_3Nrgy9ICTuFv0EfbFn5kAm3PXPd/uploaded-1798012928536-rk45bj3n.png"
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="ReviewEats"
          phone="+1 (415) 890-2143"
          email="hello@revieweats.com"
          address={[
            "742 Market Street, Suite 400",
            "San Francisco, CA 94103"
          ]}
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Dining Guide",
                  href: "#services"
                },
                {
                  text: "Top Restaurants",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Critic Reviews",
                  href: "#pricing"
                },
                {
                  text: "Diner Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq-plus-accordion"
                }
              ]
            },
            {
              title: "Legal & Contact",
              links: [
                {
                  text: "Get in Touch",
                  href: "#contact-plum-form"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 ReviewEats. All rights reserved. Professional food insights."
          toTopText="To top"
          logoSrc="https://storage.googleapis.com/webild/users/user_3Nrgy9ICTuFv0EfbFn5kAm3PXPd/uploaded-1798012928536-rk45bj3n.png"
        />
      </footer>
    </div>
  );
}
