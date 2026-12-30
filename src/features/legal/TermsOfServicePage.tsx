import { PageHero } from "@/components/site/ui";
import { usePageMeta } from "@/hooks/usePageMeta";

const sections = [
  {
    title: "Introduction",
    content: (
      <p>
        These Terms of Service govern your access to and use of the Muthammal
        Engineering Services website. The website provides information about
        the company, its engineering services, business enquiries and career
        opportunities.
      </p>
    ),
  },
  {
    title: "Acceptance of Terms",
    content: (
      <p>
        By accessing or using this website, you agree to these Terms. If you do
        not agree, please do not use the website. Any separate written agreement
        for a project or commercial engagement will govern that engagement as
        specified in that agreement.
      </p>
    ),
  },
  {
    title: "Website Usage",
    content: (
      <p>
        You may use the website for lawful purposes and in a way that does not
        interfere with its operation or other users. You must not attempt
        unauthorized access, disrupt the website, misuse its forms or upload
        malicious files or content.
      </p>
    ),
  },
  {
    title: "Company Information and Services",
    content: (
      <p>
        The website presents information about Muthammal Engineering Services
        and its engineering, fabrication, erection and related services. Website
        content is general information and is not, by itself, a quotation,
        technical specification, promise of availability or offer to enter a
        commercial engagement.
      </p>
    ),
  },
  {
    title: "Business Enquiries",
    content: (
      <p>
        You may use the enquiry form to prepare a message for sending through
        WhatsApp or your email application. Submitting or sending an enquiry
        does not automatically create a binding contract, order or obligation
        to provide services. Actual projects and commercial engagements are
        subject to separate written agreements.
      </p>
    ),
  },
  {
    title: "Careers and Job Applications",
    content: (
      <p>
        Job applications may be submitted through the careers section. Applying
        for a position does not guarantee employment, an interview or a
        particular outcome. Applications are reviewed in light of role
        requirements and business needs.
      </p>
    ),
  },
  {
    title: "Accuracy of Submitted Information",
    content: (
      <p>
        You are responsible for providing accurate, complete and current
        information when using website forms or applying for a role. Do not
        impersonate another person or submit information you are not authorized
        to provide.
      </p>
    ),
  },
  {
    title: "Resume and Document Uploads",
    content: (
      <p>
        Resume uploads must be PDF files and comply with the upload limits shown
        in the application form. Do not upload malicious files, unlawful
        material or documents that infringe another person’s rights. We may
        reject or remove an upload that does not meet these requirements or
        affects the safe operation of the website.
      </p>
    ),
  },
  {
    title: "Intellectual Property Rights",
    content: (
      <p>
        Website text, design, branding, images and other content are owned by or
        used with permission by Muthammal Engineering Services or their
        respective rights holders. You may not reproduce, distribute or use
        website content commercially without prior permission, except as
        permitted by applicable law.
      </p>
    ),
  },
  {
    title: "Third-party Links and Services",
    content: (
      <p>
        The website may link to or connect with third-party services, including
        WhatsApp, email services or an embedded map where configured. Those
        services are operated independently and subject to their own terms and
        policies. We are not responsible for third-party content or practices.
      </p>
    ),
  },
  {
    title: "Website Availability",
    content: (
      <p>
        We aim to keep the website available and current, but access may
        occasionally be interrupted for maintenance, updates or circumstances
        beyond our control. Website features and content may change or be
        discontinued.
      </p>
    ),
  },
  {
    title: "Limitation of Liability",
    content: (
      <p>
        To the extent permitted by applicable law, Muthammal Engineering
        Services is not liable for indirect or consequential loss arising from
        use of, or inability to use, this website. Nothing in these Terms
        excludes or limits liability where it cannot lawfully be excluded or
        limited. Separate written agreements may set out terms applicable to a
        project or commercial engagement.
      </p>
    ),
  },
  {
    title: "Changes to Terms",
    content: (
      <p>
        We may update these Terms when the website or our practices change. The
        updated version will be published on this page. Continued use of the
        website after an update means you use it subject to the revised Terms,
        to the extent permitted by applicable law.
      </p>
    ),
  },
  {
    title: "Governing Law",
    content: (
      <p>
        These Terms are governed by the laws of India, subject to applicable
        law. No particular court location or venue is specified by this
        provision.
      </p>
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

export function TermsOfServicePage() {
  usePageMeta(
    "Terms of Service",
    "Read the terms that apply to using the Muthammal Engineering Services website, submitting enquiries and applying for careers.",
  );

  return (
    <>
      <PageHero
        compact
        eyebrow="Website information"
        title="Terms of Service"
        description="Terms for using the Muthammal Engineering Services website, business enquiry features and careers section."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Terms of Service" },
        ]}
      />

      <article className="container-site max-w-5xl py-20 sm:py-28">
        <p className="mb-12 max-w-3xl text-lg leading-8 text-muted-foreground">
          Please read these terms before using the website or submitting
          information through its forms.
        </p>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {sections.map((section, index) => (
            <section
              key={section.title}
              aria-labelledby={`terms-section-${index + 1}`}
              className="grid gap-4 py-8 sm:grid-cols-[12rem_1fr] sm:gap-10 sm:py-10"
            >
              <h2
                id={`terms-section-${index + 1}`}
                className="font-heading text-xl text-ink sm:text-2xl"
              >
                {section.title}
              </h2>
              <div className="space-y-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8 [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:decoration-brand/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand [&_strong]:font-semibold [&_strong]:text-ink">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
