import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { Eyebrow } from "@/components/layout/Eyebrow";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { contactCopy } from "@/content/forms";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact — Lorebrary",
  description:
    "Questions, press, or just want to talk books? Write to the Lorebrary team.",
  path: "/contact",
});

// No e-mail address, name or location on this page (pages/contact.md).
export default function Contact() {
  return (
    <>
      <SkipLink />
      <SiteHeader active="/contact" />
      <main
        id="main"
        className="mx-auto grid max-w-[1200px] gap-14 px-6 pt-16 md:grid-cols-2 md:gap-24 md:px-12 md:pt-24 lg:px-16"
      >
        <div className="md:sticky md:top-28 md:self-start">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(52px,5.6vw,92px)] leading-[0.96] tracking-display text-ink">
            Say hello.
          </h1>
          <p className="mt-6 max-w-[20em] text-lead text-ink-2">
            Questions, press, or just want to talk books? We read everything,
            and we write back.
          </p>
          <p className="mt-12 max-w-[20em] border-t border-rule pt-6 font-hand text-[1.75rem] font-medium text-sepia">
            The Lorebrary team
          </p>
          <p className="mt-8 text-small text-ink-3">
            {contactCopy.faqPrefix}{" "}
            <Link href="/#faq" className="link">
              {contactCopy.faqLink}
            </Link>
            .
          </p>
        </div>
        <ContactForm />
      </main>
      <SiteFooter />
    </>
  );
}
