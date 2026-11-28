import { Link } from "@tanstack/react-router";
import logo from "@/assets/sdl-logo.png.asset.json";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <img src={logo.url} alt="SDL Sundarling" className="h-12 w-auto" loading="lazy" />
          <p className="mt-4 max-w-sm text-muted-foreground">{t.footer.tag}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <Link to="/products" className="hover:text-primary">{t.nav.products}</Link>
          <Link to="/technology" className="hover:text-primary">{t.nav.technology}</Link>
          <Link to="/about" className="hover:text-primary">{t.nav.about}</Link>
          <Link to="/contact" className="hover:text-primary">{t.nav.contact}</Link>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>{t.contact.emailV}</p>
          <p className="mt-2" dir="ltr">{t.contact.phoneV}</p>
        </div>
      </div>
      <div className="h-1 bg-sun" />
      <p className="py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} SDL Sundarling. {t.footer.rights}</p>
    </footer>
  );
}
