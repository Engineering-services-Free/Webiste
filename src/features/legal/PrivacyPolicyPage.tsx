import { PageHero } from "@/components/site/ui";
import { usePageMeta } from "@/hooks/usePageMeta";

const sections = [
  {
    title: "Introduction",
    content: (
      <p>
        Muthammal Engineering Services explains in this Privacy Policy how
        information may be collected, used, stored and protected when you use
        this website, apply for a role or contact us about our services. We
        handle information for those purposes and in accordance with applicable
        requirements.
      </p>
    ),
  },
  {
    title: "Information We Collect",
    content: (
      <>
        <p>Depending on how you use the website, information may include:</p>
        <ul>
          <li>
            <strong>Job applications:</strong> your full name, email address,
            phone number, applicant bio or introduction, and the PDF resume you
            upload.
          </li>
          <li>
            <strong>Business enquiries:</strong> your name, company name, phone
            number, selected service and requirement description.
          </li>
        </ul>
        <p>
          The business enquiry form prepares a message for you to send using
          WhatsApp or your email application. The website itself does not submit
          that form to its backend; information is shared with the selected
          service only if you choose to send the prepared message.
        </p>
      </>
    ),
  },
  {
    title: "How We Use Information",
    content: (
      <>
        <p>We use information, as applicable, to:</p>
        <ul>
          <li>Process job applications and evaluate candidate qualifications.</li>
          <li>Communicate with applicants and send application confirmation emails.</li>
          <li>Respond to business enquiries that you choose to send.</li>
          <li>Operate and improve the website and its services.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Gmail OAuth 2.0 and Email Services",
    content: (
      <>
        <p>
          Our backend uses Gmail OAuth 2.0 through Nodemailer SMTP to send
          application acknowledgement emails to applicants and internal job
          application notifications. Gmail access is limited to the permissions
          required for sending these emails. We do not access or read
          applicants’ personal Gmail inboxes, and we do not sell Google user
          data.
        </p>
        <p>
          OAuth credentials and tokens are configured as protected,
          server-side environment variables and are not intended to be exposed
          through the website. Google services are subject to Google’s
          applicable privacy policies and terms.
        </p>
      </>
    ),
  },
  {
    title: "Data Storage and Security",
    content: (
      <p>
        Job application information is processed by the website backend and
        stored using the application’s existing database and file-storage
        infrastructure. We use reasonable operational measures to protect
        information handled by these systems. No website or transmission method
        can be represented as completely secure, and we do not claim security
        certifications or guarantees that have not been established.
      </p>
    ),
  },
  {
    title: "Data Sharing",
    content: (
      <p>
        Information may be accessed by authorized recruitment personnel and by
        relevant infrastructure or communication service providers where
        necessary to operate the application, store uploaded resumes or deliver
        messages. If you choose to send a business enquiry through WhatsApp or
        your email application, that service handles the message under its own
        terms and privacy practices. We do not sell personal information.
      </p>
    ),
  },
  {
    title: "Data Retention",
    content: (
      <p>
        Application information is retained only for as long as necessary for
        recruitment and legitimate business purposes, subject to applicable
        legal requirements. The appropriate retention period may depend on the
        circumstances of the application and applicable obligations.
      </p>
    ),
  },
  {
    title: "Your Rights",
    content: (
      <p>
        You may request access to, correction of or deletion of your personal
        information by contacting us at{" "}
        <a href="mailto:info@muthammalengineering.com">
          info@muthammalengineering.com
        </a>
        . We may need to retain certain information where required by applicable
        law or for legitimate business purposes.
      </p>
    ),
  },
  {
    title: "Cookies and Third-party Services",
    content: (
      <>
        <p>
          We did not find an analytics or advertising tracking implementation
          in the website source inspected for this policy. The website may
          display an embedded map when a map URL is configured, and it provides
          links or hand-offs to services such as WhatsApp and email. Those
          third-party services may process technical or interaction data under
          their own policies when you use them.
        </p>
        <p>
          The website’s hosting and application infrastructure may also process
          technical data needed to deliver and operate the site. We do not
          describe this as behavioral tracking.
        </p>
      </>
    ),
  },
  {
    title: "Contact Information",
    content: (
      <>
        <p>Muthammal Engineering Services</p>
        <p>
          Email:{" "}
          <a href="mailto:info@muthammalengineering.com">
            info@muthammalengineering.com
          </a>
        </p>
      </>
    ),
  },
];

export function PrivacyPolicyPage() {
  usePageMeta(
    "Privacy Policy",
    "Learn how Muthammal Engineering Services handles job application and business enquiry information, including email and storage practices.",
  );

  return (
    <>
      <PageHero
        compact
        eyebrow="Your information"
        title="Privacy Policy"
        description="How Muthammal Engineering Services collects, uses and handles information shared through this website."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <article className="container-site max-w-5xl py-20 sm:py-28">
        <p className="mb-12 max-w-3xl text-lg leading-8 text-muted-foreground">
          This policy applies to information provided through the website,
          including job applications and messages that you choose to send to us.
        </p>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {sections.map((section, index) => (
            <section
              key={section.title}
              aria-labelledby={`privacy-section-${index + 1}`}
              className="grid gap-4 py-8 sm:grid-cols-[12rem_1fr] sm:gap-10 sm:py-10"
            >
              <h2
                id={`privacy-section-${index + 1}`}
                className="font-heading text-xl text-ink sm:text-2xl"
              >
                {section.title}
              </h2>
              <div className="space-y-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8 [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:decoration-brand/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
