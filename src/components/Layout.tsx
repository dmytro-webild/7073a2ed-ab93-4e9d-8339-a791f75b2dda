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
              name: "The Funnel",
              href: "#funnel"
            },
            {
              name: "Frameworks",
              href: "#seven-ps"
            },
            {
              name: "Work",
              href: "#work"
            },
            {
              name: "Brands",
              href: "/brands"
            }
          ]}
          primaryButton={{
            text: "Send brief",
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
                  text: "The Funnel",
                  href: "#funnel"
                },
                {
                  text: "Work Portfolio",
                  href: "#work"
                },
                {
                  text: "Brands Directory",
                  href: "/brands"
                },
                {
                  text: "Send a Brief",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Frameworks",
              links: [
                {
                  text: "Purple Cow",
                  href: "#purple-cow"
                },
                {
                  text: "The 7Ps Mix",
                  href: "#seven-ps"
                },
                {
                  text: "AIDA + FOGG Model",
                  href: "#aida-fogg"
                },
                {
                  text: "Mere Exposure",
                  href: "#mere-exposure"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "LinkedIn",
                  href: "https://linkedin.com/in/akshay-jain"
                },
                {
                  text: "Email: ",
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
