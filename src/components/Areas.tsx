import { Clock, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { branches, comingSoon, site, type Branch } from "@/lib/site";

function BranchCard({ branch, className = "" }: { branch: Branch; className?: string }) {
  return (
    <address className={`flex flex-col gap-4 rounded-lg border border-line bg-white p-6 not-italic ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand text-accent">
          <MapPin aria-hidden="true" className="size-5" />
        </span>
        {branch.note && (
          <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-brand">
            {branch.note}
          </span>
        )}
      </div>
      <div>
        <h3 className="font-serif text-2xl leading-tight text-brand">{branch.name}</h3>
        <p className="mt-2 leading-7 text-muted">
          <span className="block font-semibold text-brand">{site.name}</span>
          {branch.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="mt-1 block text-sm font-semibold uppercase tracking-[0.08em] text-brand">PIN {branch.pin}</span>
        </p>
      </div>
    </address>
  );
}

export function Areas() {
  const [main, ...others] = branches;
  return (
    <section id="areas" aria-labelledby="areas-heading" className="bg-white py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading title={<span id="areas-heading">We&rsquo;re Here to Help</span>} />
          <p className="text-lg leading-8 text-muted">
            Connect with our team, explore our services, or visit any of our branches. Call ahead to speak with an advisor
            and get the assistance you need.
          </p>

          <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="flex flex-col gap-2 bg-white p-6">
              <Clock aria-hidden="true" className="size-5 text-accent-text" />
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Hours</dt>
              <dd className="font-semibold leading-snug text-brand">
                {site.hours.days}
                <br />
                {site.hours.time}
              </dd>
            </div>
            <div className="flex flex-col gap-2 bg-white p-6">
              <Phone aria-hidden="true" className="size-5 text-accent-text" />
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Phone</dt>
              <dd>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="font-semibold leading-snug text-brand underline-offset-4 hover:text-accent-text hover:underline"
                >
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>

        <div className="flex flex-col gap-10 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal className="sm:col-span-2">
              <BranchCard branch={main} />
            </Reveal>
            {others.map((branch, i) => (
              <Reveal key={branch.id} delay={80 * (i + 1)}>
                <BranchCard branch={branch} className="h-full" />
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Branches opening soon</h3>
            <ul className="flex flex-wrap gap-2.5">
              {comingSoon.map((town) => (
                <li
                  key={town}
                  className="rounded-md border border-dashed border-brand/30 bg-paper px-4 py-2 text-[0.95rem] font-semibold text-brand"
                >
                  {town}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
