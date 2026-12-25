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
          email="audrintanti@gmail.com"
          logoSrc="https://storage.googleapis.com/webild/users/user_3Nrgy9ICTuFv0EfbFn5kAm3PXPd/uploaded-1798012928536-rk45bj3n.png"
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="ReviewEats"
          email="audrintanti@gmail.com"
          address={[
            {
              text: "Malta",
              href: "https://www.google.com/maps/place/Malta/@35.9352615,14.2959503,12z/data=!3m1!4b1!4m6!3m5!1s0x130e45281d8647c5:0xf582d86136be4239!8m2!3d35.937496!4d14.375416!16zL20vMDR2M3E?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
            }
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
