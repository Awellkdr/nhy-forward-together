import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import logo from "@/assets/nhy-group-vector.asset.json";
import { sectors } from "@/lib/nhy/site";
import { SiteLink } from "./link";
export function Header() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const location = useLocation();
  useEffect(() => setReady(true), []);
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header" data-inner-page={location.pathname !== "/"}>
        <div className="header-inner">
          <SiteLink href="/" className="brand">
            <img src={logo.url} alt="NHY Group — Home" width="190" height="98" />
          </SiteLink>
          <div className="desktop-nav">
            <nav aria-label="Main navigation">
              <SiteLink href="/" className="nav-link">
                Home
              </SiteLink>
              <SiteLink href="/about" className="nav-link">
                About
              </SiteLink>
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className="business-trigger"
                      data-current={location.pathname.startsWith("/businesses")}
                    >
                      Our Businesses
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="mega-menu">
                        <div className="mega-intro">
                          <span>Our portfolio</span>
                          <h3>
                            Different businesses.
                            <br />
                            One shared commitment.
                          </h3>
                          <NavigationMenuLink asChild>
                            <SiteLink href="/businesses" arrow>
                              Explore all businesses
                            </SiteLink>
                          </NavigationMenuLink>
                        </div>
                        <div className="mega-links">
                          {sectors.map((s) => (
                            <NavigationMenuLink asChild key={s.path}>
                              <SiteLink href={s.path} arrow>
                                {s.name}
                              </SiteLink>
                            </NavigationMenuLink>
                          ))}
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <SiteLink href="/brands" className="nav-link">
                Our Brands
              </SiteLink>
              <SiteLink href="/investments" className="nav-link">
                Investments
              </SiteLink>
            </nav>
            <div className="header-actions">
              <SiteLink href="/contact" className="contact-link">
                Contact
              </SiteLink>
              <SiteLink href="/partnerships" className="button button-primary" arrow>
                Partner with NHY
              </SiteLink>
            </div>
          </div>
          <div className="mobile-nav">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  className="menu-button"
                  aria-label="Open menu"
                  data-testid={ready ? "navigation-ready" : "navigation-loading"}
                >
                  <Menu size={25} />
                </button>
              </SheetTrigger>
              <SheetContent className="mobile-sheet">
                <SheetTitle>Explore NHY</SheetTitle>
                <SheetDescription>Global brands. Local expertise.</SheetDescription>
                <nav aria-label="Mobile navigation">
                  {[
                    ["Home", "/"],
                    ["About", "/about"],
                    ["Our Businesses", "/businesses"],
                    ...sectors.map((s) => [s.name, s.path]),
                    ["Our Brands", "/brands"],
                    ["Investments", "/investments"],
                    ["Contact", "/contact"],
                    ["Partner with NHY", "/partnerships"],
                  ].map(([name, href]) => (
                    <SiteLink key={href} href={href ?? "/"} onClick={() => setOpen(false)}>
                      {name}
                    </SiteLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
          <span hidden data-testid={ready ? "app-ready" : "app-loading"} />
        </div>
      </header>
    </>
  );
}
