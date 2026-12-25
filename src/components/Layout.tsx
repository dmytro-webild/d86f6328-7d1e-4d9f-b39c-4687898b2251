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
          email="audrintanti@live.com"
          address={[
            {
              text: "Malta",
              href: "https://emea01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fwww.google.com%2Fmaps%2Fplace%2FMalta%2F%4035.9352615%2C14.2959503%2C12z%2Fdata%3D!3m1!4b1!4m6!3m5!1s0x130e45281d8647c5%3A0xf582d86136be4239!8m2!3d35.937496!4d14.375416!16zL20vMDR2M3E%3Fentry%3Dttu%26g_ep%3DEgoyMDI2MTIxNi4wIKXMDSoASAFQAw%253D%253D&data=05%7C02%7C%7C8a2da7d386a0470391bb08df623f59da%7C84df9e7fe9f640afb435aaaaaaaaaaaa%7C1%7C0%7C639337696354943101%7CUnknown%7CTWFpbGZsb3d8eyJFbXB0eU1hcGkiOnRydWUsIlYiOiIwLjAuMDAwMCIsIlAiOiJXaW4zBiIsIkFOIjoiTWFpbCIsIldUIjoyfQ%3D%3D%7C0%7C%7C%7C&sdata=hzJIaOrQ87QSZtoQiD6mDNTrtuM2LQi0F%2BYxaYPCH5w%3D&reserved=0"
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
