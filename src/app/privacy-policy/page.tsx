import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Étudist handles music sheets and practice data locally on your iPad.",
};

function EmailLink() {
  return (
    <a
      href={`mailto:${siteConfig.supportEmail}`}
      className="text-ink underline underline-offset-4"
    >
      {siteConfig.supportEmail}
    </a>
  );
}

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "1. Introduction",
    body: (
      <>
        <p>
          Étudist is a piano pre-practice application for iPad, developed and
          operated by the Étudist Team. This Privacy Policy explains how the
          App handles your information, how it is stored and used, and the
          choices you have regarding your data.
        </p>
        <p>
          Étudist is designed with privacy in mind. The App processes and
          stores your data locally on your device, without requiring user
          accounts, external servers, or third-party data processing services.
        </p>
        <p>
          By using Étudist, you acknowledge the practices described in this
          Privacy Policy.
        </p>
      </>
    ),
  },
  {
    title: "2. Information We Handle",
    body: (
      <>
        <p>
          Étudist operates entirely on your iPad. The information you provide
          or generate while using the App is processed and stored locally on
          your device. We do not receive, access, or collect this information.
        </p>
        <p>The types of information handled by the App include:</p>
        <ul className="flex list-disc flex-col gap-3 pl-5">
          <li>
            <span className="text-ink">Music Sheet Data:</span> Music sheets
            you upload to the App, stored locally on your device.
          </li>
          <li>
            <span className="text-ink">Technical and Diagnostic Data:</span>{" "}
            Étudist does not independently collect or transmit technical or
            diagnostic data to us.
          </li>
        </ul>
        <p>
          Étudist does not collect your contact information, location data, or
          photos.
        </p>
      </>
    ),
  },
  {
    title: "3. How We Use Your Information",
    body: (
      <>
        <p>
          All information handled by Étudist is used locally on your device to
          provide the App&apos;s features and improve your practice experience.
        </p>
        <p>
          The App uses on-device AI processing to analyze uploaded music
          sheets, identify technical patterns, and generate relevant practice
          recommendations. This processing takes place directly on your iPad
          without sending your music sheets or related data to external servers
          or AI services.
        </p>
        <p>
          Since we do not receive or store your personal data, we do not use it
          for any other purposes.
        </p>
        <p>
          The only information we may receive directly from you is information
          you voluntarily provide, such as when you contact us by email for
          support or privacy-related questions.
        </p>
      </>
    ),
  },
  {
    title: "4. Data Sharing and Third-Party Services",
    body: (
      <>
        <p>
          Étudist does not sell, share, or disclose your personal data to third
          parties because we do not collect or hold copies of your data.
        </p>
        <p>
          The App does not include third-party advertising, analytics, tracking
          services, or external AI processing services.
        </p>
        <p>
          Your uploaded music sheets and practice data remain on your device
          and are not transmitted to us or other third parties by the App.
        </p>
      </>
    ),
  },
  {
    title: "5. Data Storage, Retention, and Security",
    body: (
      <>
        <p>
          Your data is stored locally on your iPad, and we do not maintain
          copies on external servers.
        </p>
        <p>
          Your data remains on your device until you delete it through the App
          or uninstall Étudist, which removes the App&apos;s locally stored
          data.
        </p>
        <p>
          If you use device backup services such as iCloud Backup, your App
          data may be included in those backups, depending on your device
          settings and Apple&apos;s policies.
        </p>
        <p>
          Since your data is stored on your device, its security also depends
          on your device&apos;s security settings, including your passcode and
          other available protections.
        </p>
      </>
    ),
  },
  {
    title: "6. Your Rights and Data Control",
    body: (
      <>
        <p>
          You have control over the information stored by Étudist. You can:
        </p>
        <ul className="flex list-disc flex-col gap-3 pl-5">
          <li>
            <span className="text-ink">Delete individual files:</span> Remove
            uploaded music sheets and related data through the App&apos;s
            library.
          </li>
          <li>
            <span className="text-ink">Delete all App data:</span> Uninstall
            Étudist to remove its locally stored data.
          </li>
          <li>
            <span className="text-ink">Manage permissions:</span> Review or
            revoke the App&apos;s permissions at any time through your iPadOS
            Settings.
          </li>
        </ul>
        <p>
          Because we do not store copies of your data, we cannot directly
          access, modify, or delete it on your behalf.
        </p>
        <p>
          If you have any questions or concerns regarding your privacy, you can
          contact us at <EmailLink />.
        </p>
      </>
    ),
  },
  {
    title: "7. International Data Transfers",
    body: (
      <>
        <p>
          Étudist does not transfer your locally stored data to any country
          because the App does not operate its own data servers or send your
          information to external processing services.
        </p>
        <p>
          However, if you use services such as iCloud Backup, Apple may store
          backup copies of your data in accordance with its own terms and
          privacy policies.
        </p>
      </>
    ),
  },
  {
    title: "8. Changes to This Privacy Policy",
    body: (
      <>
        <p>
          We may update this Privacy Policy from time to time to reflect
          changes to the App or its privacy practices.
        </p>
        <p>
          If significant changes are made, we will notify users through the App
          or this page. The &quot;Last Updated&quot; date at the beginning of
          this policy will also be revised.
        </p>
      </>
    ),
  },
  {
    title: "9. Contact Us",
    body: (
      <>
        <p>
          If you have any questions, concerns, or requests regarding this
          Privacy Policy, please contact:
        </p>
        <p>
          <span className="text-ink">Étudist Team</span>
          <br />
          Email: <EmailLink />
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <p className="text-xs tracking-[0.22em] text-ink uppercase">Étudist</p>
      <h1 className="mt-4 text-4xl leading-tight text-ink sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-6 text-lg leading-8 text-ink/80">
        Last Updated: 26 November 2026
      </p>

      <div className="mt-14 flex flex-col gap-12">
        {sections.map((section) => (
          <section key={section.title} className="border-t border-ink/15 pt-8">
            <h2 className="text-2xl text-ink">{section.title}</h2>
            <div className="mt-4 flex flex-col gap-4 leading-7 text-ink/85">
              {section.body}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
