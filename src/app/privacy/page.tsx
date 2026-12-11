import type { Metadata } from "next";
import Link from "next/link";
import { martians as brand } from "@/config/brand";
import { getSiteSettings } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${brand.name} uses the information you share in your application.`,
};

/**
 * PLACEHOLDER. Have this text reviewed by someone qualified before collecting
 * real applications.
 */
export default async function PrivacyPage() {
  const site = await getSiteSettings();
  return (
    <main className="mx-auto flex max-w-[720px] flex-col gap-6 px-6 py-24 leading-relaxed">
      <Link
        href="/"
        className="text-sm font-semibold text-primary-text hover:underline"
      >
        ← Back to home
      </Link>
      <h1 className="font-serif text-4xl font-normal">Privacy Policy</h1>
      <p className="rounded-xl border border-dashed border-line-strong p-4 text-sm text-muted">
        Draft placeholder. This page must be replaced with a reviewed policy
        before launch.
      </p>
      <h2 className="text-2xl font-semibold">What we collect</h2>
      <p className="text-muted">
        When you apply, we collect your name, phone number, email address,
        governorate, education details, field of interest, skills and your
        answer to why you want to join.
      </p>
      <h2 className="text-2xl font-semibold">Why we collect it</h2>
      <p className="text-muted">
        We use this information only to review your application and to contact
        you about it by phone, WhatsApp or email. We do not sell your
        information.
      </p>
      <h2 className="text-2xl font-semibold">Your choices</h2>
      <p className="text-muted">
        You can ask us to see, correct or delete your information at any time by
        contacting {site.email}.
      </p>
    </main>
  );
}
