import Year from "@/components/layout/Year";
import Logo from "@/components/ui/Logo";
import { contact, navLinks, site } from "@/data/gymData";
import { programs } from "@/data/programs";

export default function Footer() {
  const socials = Object.entries(contact.socials).filter(([, url]) => url);
  return (
    <footer className="border-t border-line bg-black">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 text-sm text-soft">
            Strength. Discipline. Transformation. Train with a community that
            pushes you to be better every day.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-display text-xl text-gold">Quick Links</h2>
          <ul className="mt-4 space-y-2 text-sm text-soft">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-xl text-gold">Programs</h2>
          <ul className="mt-4 space-y-2 text-sm text-soft">
            {programs.map((p) => (
              <li key={p.id}>{p.title}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl text-gold">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-soft">
            <li>{contact.address ?? "Address to be added"}</li>
            <li>{contact.phone ?? "Phone to be added"}</li>
            {contact.email && <li>{contact.email}</li>}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-4 text-sm">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="capitalize text-gold hover:text-gold-light"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-muted">
        &copy; <Year /> {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
