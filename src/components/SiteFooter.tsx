import { Link } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";
import logo from "@/assets/veillance-logo.svg";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="Veillance" width={32} height={32} className="h-8 w-8" />
            <span className="text-base font-extrabold tracking-tight text-primary">Veillance</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            La détection de chute non intrusive pour les EHPAD, maisons de retraite et résidences
            services. Sans caméra, sans objet à porter.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-primary">Navigation</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="transition-colors hover:text-primary">
                Accueil
              </Link>
            </li>
            <li>
              <Link to="/technologie" className="transition-colors hover:text-primary">
                Technologie
              </Link>
            </li>
            <li>
              <Link to="/a-propos" className="transition-colors hover:text-primary">
                À propos
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-primary">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand" />
              contact@veillance.fr
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand" />
              France
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Veillance. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link to="/mentions-legales" className="transition-colors hover:text-primary">
              Mentions légales
            </Link>
            <Link to="/confidentialite" className="transition-colors hover:text-primary">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
