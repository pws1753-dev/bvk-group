import Image from "next/image";
import Link from "next/link";
import { manufacturingProcesses } from "@/content/manufacturing-processes";
import { getIcon } from "@/lib/content/icons";

const HERO = "/media/bvk-process-hero-manufacturing-floor.webp";

export default function HomeProcess() {
  return (
    <section
      id="process"
      className="section relative scroll-mt-24 overflow-hidden bg-[linear-gradient(135deg,#fff_0%,#f3f6f6_55%,#eef2f2_100%)]"
    >
      <div className="shell">
        <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div>
            <p className="eyebrow text-brand-deep">Our manufacturing process</p>
            <h2 className="process-title pt-6 font-display text-ink">
              From concept <span className="block text-brand-deep">to component.</span>
            </h2>
            <p className="max-w-md pt-6 text-base leading-relaxed text-grey lg:text-lg">
              We select and sequence nine manufacturing processes to suit each part. Treatments
              include ultrasonic cleaning, micro-structure annealing, edge treatments and
              specialised coatings.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/process-treatments#components" className="font-semibold text-brand-deep underline underline-offset-4">
                See treatments
              </Link>
              <Link href="/engineering-manufacturing#manufacturing-services" className="font-semibold text-brand-deep underline underline-offset-4">
                See all nine manufacturing processes
              </Link>
            </div>
          </div>

          <figure className="relative aspect-[16/9] overflow-hidden rounded-2xl shadow-[0_30px_60px_-35px_rgb(0_0_0/0.45)] lg:[clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)] lg:rounded-none lg:rounded-br-2xl lg:rounded-tr-2xl">
            <Image
              src={HERO}
              alt="Mesh weaving, slitting and finished filter elements on a BVK production floor"
              fill
              priority={false}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </figure>
        </div>

        <ul role="list" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {manufacturingProcesses.map((process) => {
            const Icon = getIcon(process.icon);
            return (
              <li key={process.title} className="flex gap-4 rounded-xl border border-hairline bg-white p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-deep/10 text-brand-deep">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">{process.title}</h3>
                  <p className="pt-1 text-grey">{process.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
