import { CheckCircle2, FileText, Mail, MessageCircle, X } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

import { useContact } from "@/hooks/useContact";
import { whatsappHref } from "@/lib/format";
import type { CareerPost } from "@/typings/career.typings";

import { formatJobType } from "../careerUtils";

interface CareerApplyFormProps {
  post: CareerPost;
  categoryName?: string;
}

interface SubmittedApplication {
  fullName: string;
  email: string;
  phone: string;
  bio: string;
  resumeName: string;
  mailtoUrl?: string;
  whatsappUrl?: string;
}

const MAX_PDF_BYTES = 10 * 1024 * 1024;

const fieldClass =
  "w-full rounded-[4px] border border-ink/15 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-3 focus:ring-brand/15";

export const CareerApplyForm = ({ post, categoryName }: CareerApplyFormProps) => {
  const contact = useContact().data?.data;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedApplication | null>(null);

  const isClosed = post.status === "closed" || !post.isActive;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setErrorMessage(null);

    if (!file) {
      setResumeFile(null);
      return;
    }

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setResumeFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setErrorMessage("Please upload your CV/Resume in .pdf format.");
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      setResumeFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setErrorMessage("CV/Resume file must be 10 MB or smaller.");
      return;
    }

    setResumeFile(file);
  };

  const clearResume = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedBio = bio.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedBio) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (!resumeFile) {
      setErrorMessage("Please upload your CV/Resume (.pdf).");
      return;
    }

    if (!consent) {
      setErrorMessage(
        "Please agree to the storage and handling of your data to continue.",
      );
      return;
    }

    const details = [
      `Position: ${post.jobTitle}`,
      categoryName && `Job Category: ${categoryName}`,
      `Job Type: ${formatJobType(post.jobType)}`,
      post.location && `Location: ${post.location}`,
      "",
      `Full Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Phone: ${trimmedPhone}`,
      `CV/Resume File: ${resumeFile.name} (Please attach this PDF file before sending)`,
      "",
      "Bio / Cover Note:",
      trimmedBio,
    ]
      .filter((line): line is string => typeof line === "string")
      .join("\n");

    const mailtoUrl = contact?.email
      ? `mailto:${contact.email}?subject=${encodeURIComponent(`Job Application – ${post.jobTitle} (${trimmedName})`)}&body=${encodeURIComponent(details)}`
      : undefined;

    const whatsappUrl = contact?.whatsappNumber
      ? whatsappHref(
          contact.whatsappNumber,
          `Hello Muthammal Engineering,\n\nI would like to apply for ${post.jobTitle}.\n\n${details}`,
        )
      : undefined;

    setSubmitted({
      fullName: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      bio: trimmedBio,
      resumeName: resumeFile.name,
      mailtoUrl,
      whatsappUrl,
    });

    if (mailtoUrl) {
      window.location.href = mailtoUrl;
    }
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setBio("");
    setConsent(false);
    setErrorMessage(null);
    setSubmitted(null);
    clearResume();
  };

  if (isClosed) {
    return (
      <div className="rounded-[4px] border border-ink/12 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(13,15,18,0.2)] sm:p-10 lg:sticky lg:top-28">
        <h2 className="font-heading text-2xl text-ink sm:text-[1.75rem]">
          Applications closed
        </h2>
        <p className="mt-3 leading-7 text-muted-foreground">
          This position is no longer accepting new applications. Explore our other open roles on the Careers page.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[4px] border border-ink/12 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(13,15,18,0.22)] sm:p-10 lg:sticky lg:top-28">
      <h2 className="font-heading text-2xl text-ink sm:text-[1.85rem]">
        Apply for this position
      </h2>

      {submitted ? (
        <div className="mt-6 space-y-5">
          <div className="flex items-start gap-3 rounded-[4px] border border-brand/25 bg-brand/5 p-4 text-sm leading-6 text-ink">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" />
            <div>
              <p className="font-semibold">
                Application prepared for {post.jobTitle}
              </p>
              <p className="mt-1 text-muted-foreground">
                Thank you, {submitted.fullName}. Please attach your PDF file (
                <span className="font-medium text-ink">{submitted.resumeName}</span>
                ) when sending your application message.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {submitted.mailtoUrl && (
              <a
                href={submitted.mailtoUrl}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand"
              >
                <Mail className="size-4" />
                Send via Email
              </a>
            )}
            {submitted.whatsappUrl && (
              <a
                href={submitted.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                <MessageCircle className="size-4" />
                Send via WhatsApp
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={resetForm}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground underline underline-offset-4 transition hover:text-ink"
          >
            Submit another application
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <label className="grid gap-1.5 text-sm font-medium text-ink/80">
            <span>
              Full Name <span className="text-brand-red">*</span>
            </span>
            <input
              type="text"
              name="fullName"
              required
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-ink/80">
            <span>
              Email <span className="text-brand-red">*</span>
            </span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-ink/80">
            <span>
              Phone <span className="text-brand-red">*</span>
            </span>
            <input
              type="tel"
              name="phone"
              required
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-ink/80">
            <span>
              Bio <span className="text-brand-red">*</span>
            </span>
            <textarea
              name="bio"
              required
              rows={4}
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              className={fieldClass}
            />
          </label>

          <div className="grid gap-1.5 text-sm font-medium text-ink/80">
            <label htmlFor="career-cv-upload">
              Upload CV/Resume <span className="text-brand-red">*</span>
            </label>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-ink/15 bg-white px-3.5 py-3">
              <input
                ref={fileInputRef}
                id="career-cv-upload"
                name="resume"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="w-full text-sm text-ink file:mr-3 file:cursor-pointer file:rounded-[3px] file:border file:border-ink/25 file:bg-paper file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-ink hover:file:bg-ink/5"
              />
            </div>
            {resumeFile && (
              <div className="mt-1 flex items-center justify-between gap-2 rounded-[4px] bg-paper px-3 py-2 text-xs text-ink/80">
                <span className="flex min-w-0 items-center gap-1.5 truncate">
                  <FileText className="size-3.5 shrink-0 text-brand" />
                  <span className="truncate">{resumeFile.name}</span>
                </span>
                <button
                  type="button"
                  onClick={clearResume}
                  aria-label="Remove selected CV"
                  className="shrink-0 text-ink/50 transition hover:text-brand-red"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            )}
            <p className="text-xs font-normal text-muted-foreground">
              Allowed Type(s): .pdf
            </p>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-sm leading-6 text-ink/80">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-1 size-4 shrink-0 rounded border-ink/30 accent-brand"
            />
            <span>
              By using this form you agree with the storage and handling of your
              data by this website. <span className="text-brand-red">*</span>
            </span>
          </label>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-[4px] border border-brand-red/30 bg-brand-red/5 px-3.5 py-2.5 text-sm text-brand-red"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-ink px-9 py-3.5 text-sm font-semibold text-white transition hover:bg-brand"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};
