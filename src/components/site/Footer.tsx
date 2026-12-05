import { CalendarDays, Clock, Instagram, Mail, MapPin, Youtube } from "lucide-react";
import { RegisterLink } from "@/components/site/RegisterCta";
import { StringLights } from "@/components/festive/Decor";
import { EVENT } from "@/lib/event";

export function Footer() {
  return (
    <footer id="contact" className="velvet relative overflow-hidden">
      <StringLights count={26} className="-mt-1" />
      <div className="relative mx-auto max-w-7xl px-5 pt-14 pb-10 md:px-8">
        <div className="text-center">
          <p className="font-script text-5xl text-snow script-glow sm:text-7xl">Merry Christmas</p>
          <p className="eyebrow mt-4">from all of us at TPH Creatives</p>
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-3">
          <div>
            <p className="leading-none">
              <span className="font-poster text-3xl uppercase tracking-wide text-snow">
                TPH Creatives
              </span>{" "}
              <span className="font-script text-4xl text-primary">Night</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {EVENT.tagline}. Where iron sharpens iron (Proverbs 27:17).
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={EVENT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-snow transition-colors hover:text-primary"
              >
                <Instagram size={19} />
              </a>
              <a
                href={EVENT.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-snow transition-colors hover:text-primary"
              >
                <Youtube size={19} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl uppercase tracking-wide">The details</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <CalendarDays size={17} className="text-primary" /> {EVENT.weekday}{" "}
                {EVENT.dateLabel}
              </li>
              <li className="flex items-center gap-3">
                <Clock size={17} className="text-primary" /> {EVENT.time}
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={17} className="text-primary" /> {EVENT.venue} · {EVENT.eircode}
              </li>
              <li className="pt-2">
                <RegisterLink className="font-bold text-primary hover:underline">
                  Register now →
                </RegisterLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl uppercase tracking-wide">Get in touch</h3>
            <p className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
              <Mail size={17} className="text-primary" />
              <a href={`mailto:${EVENT.email}`} className="hover:text-snow">
                {EVENT.email}
              </a>
            </p>
            <p className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
              <Instagram size={17} className="text-primary" />
              <a
                href={EVENT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-snow"
              >
                @tphcreatives
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} TPH Creatives · {EVENT.venue}
        </div>
      </div>
    </footer>
  );
}
