import { PageHeader } from "@/components/sections";
import { RedDot } from "@/components/ui";
import { addressLines, site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Privacy notice",
  description: "How Solswall handles the personal information you share through this website.",
  path: "/privacy",
});

const sections = [
  {
    title: "What we collect",
    body: [
      "When you send an enquiry through the form on our contact page, we receive the details you enter: your name, email address, company (if given), the service you're interested in, an optional budget range and your project description.",
      "This website does not use analytics or advertising cookies.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your details only to read and reply to your enquiry and, if we go on to work together, to manage that relationship. We do not sell your information or add you to marketing lists.",
    ],
  },
  {
    title: "Who handles it",
    body: [
      "Enquiries are delivered to our studio inbox by an email delivery provider acting on our behalf. The website is hosted by a cloud hosting provider, which processes technical request data (such as IP addresses) to serve pages securely.",
    ],
  },
  {
    title: "How long we keep it",
    body: ["We keep enquiry details only for as long as needed to respond and manage any resulting business relationship."],
  },
  {
    title: "Your choices",
    body: [
      `You can ask us to access, correct or delete the information you've shared by emailing ${site.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        variant="drift"
        title={
          <>
            Privacy <strong>notice</strong>
            <RedDot />
          </>
        }
        intro="Plainly: what we collect through this website, why, and what you can ask us to do with it."
      />
      <div className="container-x mt-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-muted">Last updated: December 2026</p>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {sections.map((s, i) => (
              <section key={s.title} className="grid gap-4 py-10 sm:grid-cols-[3rem_1fr]">
                <span className="font-display text-sm text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="font-display text-[1.4rem] font-normal tracking-tight">{s.title}</h2>
                  {s.body.map((p) => (
                    <p key={p} className="mt-4 leading-relaxed text-fg-soft">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <address className="mt-10 text-sm not-italic leading-relaxed text-muted">
            Solswall
            {addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
            <a href={`mailto:${site.email}`} className="mt-2 inline-block text-fg-soft underline underline-offset-4">
              {site.email}
            </a>
          </address>
        </div>
      </div>
    </>
  );
}
