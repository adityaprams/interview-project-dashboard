import { Button } from "./ui/button";
import { NAV_LINKS } from "@/constants/navigation-constants";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export const DashboardHeader = () => {
  return (
    <header className="bg-card font-aileron">
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-2">
          <img
            src="./logos/logo-excuseme.svg"
            alt="Excuseme"
            className="h-10 md:h-16 ml-0 md:ml-28"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <Button variant="ghost" size="icon" className="ml-6">
            <img src="./icons/icon-menu.svg" alt="Menu" className="h-8 w-8" />
          </Button>
        </nav>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <img
                  src="./icons/icon-menu.svg"
                  alt="Menu"
                  className="h-8 w-8"
                />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-4">
              <nav className="flex flex-col gap-4 mt-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-base font-medium hover:text-primary"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
