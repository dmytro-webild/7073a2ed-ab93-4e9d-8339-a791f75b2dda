import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Akshay Jain"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "360° System",
              href: "#services"
            },
            {
              name: "Frameworks",
              href: "#model"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            }
          ]}
          primaryButton={{
            text: "Get in touch",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="Akshay Jain"
          note="360° marketing strategy, creative direction, and system execution based in Indore, India."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Overview",
                  href: "#home"
                },
                {
                  text: "360° Wheel",
                  href: "#services"
                },
                {
                  text: "Framework Shelf",
                  href: "#model"
                },
                {
                  text: "Get in Touch",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Capabilities",
              links: [
                {
                  text: "Brand Strategy",
                  href: "#services"
                },
                {
                  text: "Trade & Experiential",
                  href: "#services"
                },
                {
                  text: "Funnel Execution",
                  href: "#model"
                },
                {
                  text: "Digital Systems",
                  href: "#services"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "Twitter",
                  href: "#"
                },
                {
                  text: "Email us",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 Akshay Jain. All rights reserved."
        />
      </footer>
    </div>
  );
}
