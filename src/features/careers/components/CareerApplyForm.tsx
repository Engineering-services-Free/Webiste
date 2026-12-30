import { CheckCircle2, FileText, Loader2, X } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
  useCheckCareerApply,
  useCreateCareerApply,
  useUploadResume,
} from "@/hooks/useCareer";

import type { CareerPost } from "@/typings/career.typings";

interface CareerApplyFormProps {
  post: CareerPost;
}

const MAX_PDF_BYTES = 10 * 1024 * 1024;

const fieldClass =
  "w-full rounded-[4px] border border-ink/15 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-3 focus:ring-brand/15";

export const CareerApplyForm = ({ post }: CareerApplyFormProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const createCareerApplyMutation = useCreateCareerApply();
  const checkCareerApplyMutation = useCheckCareerApply();
  const uploadResumeMutation = useUploadResume();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isSubmitting =
    checkCareerApplyMutation.isPending ||
    uploadResumeMutation.isPending ||
    createCareerApplyMutation.isPending;

  const isClosed =
    post.status === "closed" ||
    !post.isActive ||
    Boolean(
      post.applicationDeadline &&
      new Date(post.applicationDeadline).getTime() <= Date.now(),
    );

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;

    setErrorMessage(null);

    if (!file) {
      setResumeFile(null);
      return;
    }

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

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

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setBio("");
    setConsent(false);
    setErrorMessage(null);
    setIsSubmitted(false);
    clearResume();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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

    try {
      await checkCareerApplyMutation.mutateAsync({
        jobId: post.id,
        email: trimmedEmail,
        phone: trimmedPhone,
      });

      const uploadResponse = await uploadResumeMutation.mutateAsync(resumeFile);

      const resumeReference =
        uploadResponse.data.url ?? uploadResponse.data.storagePath;

      if (!resumeReference) {
        throw new Error("Resume upload failed. Please try again.");
      }

      await createCareerApplyMutation.mutateAsync({
        jobId: post.id,
        fullName: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        bio: trimmedBio,
        resume: resumeReference,
      });

      setIsSubmitted(true);
      clearResume();
    } catch (error) {
      const apiError = axios.isAxiosError<{
        error?: { code?: string; message?: string };
      }>(error)
        ? error.response?.data?.error
        : undefined;

      if (apiError?.code === "DUPLICATE_RESOURCE") {
        setErrorMessage(
          apiError.message ??
            "You already have an active application for this position using this email address or phone number.",
        );
        return;
      }

      const message =
        error instanceof Error
          ? error.message
          : "Failed to submit your application. Please try again.";

      setErrorMessage(message);
    }
  };

  if (isClosed) {
    return (
      <div className="rounded-[4px] border border-ink/12 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(13,15,18,0.2)] sm:p-10 lg:sticky lg:top-28">
        <h2 className="font-heading text-2xl text-ink sm:text-[1.75rem]">
          Applications closed
        </h2>

        <p className="mt-3 leading-7 text-muted-foreground">
          This position is no longer accepting new applications. Explore our
          other open roles on the Careers page.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[4px] border border-ink/12 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(13,15,18,0.22)] sm:p-10 lg:sticky lg:top-28">
      <h2 className="font-heading text-2xl text-ink sm:text-[1.85rem]">
        Apply for this position
      </h2>

      {isSubmitted ? (
        <div className="mt-6 space-y-5">
          <div className="flex items-start gap-3 rounded-[4px] border border-brand/25 bg-brand/5 p-4 text-sm leading-6 text-ink">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" />

            <div>
              <p className="font-semibold">
                Application submitted successfully
              </p>

              <p className="mt-1 text-muted-foreground">
                Thank you, {fullName}. Your application for{" "}
                <span className="font-medium text-ink">{post.jobTitle}</span>{" "}
                has been received.
              </p>
            </div>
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

            {resumeFile ? (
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
            ) : null}

            <p className="text-xs font-normal text-muted-foreground">
              Allowed Type(s): .pdf, maximum 10 MB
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
              data by this website. Read our{" "}
              <Link
                to="/privacy-policy"
                className="font-medium text-brand underline decoration-brand/40 underline-offset-2 transition hover:decoration-brand"
              >
                Privacy Policy
              </Link>
              . <span className="text-brand-red">*</span>
            </span>
          </label>

          {errorMessage ? (
            <p
              role="alert"
              className="rounded-[4px] border border-brand-red/30 bg-brand-red/5 px-3.5 py-2.5 text-sm text-brand-red"
            >
              {errorMessage}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-9 py-3.5 text-sm font-semibold text-white transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />

                {uploadResumeMutation.isPending
                  ? "Uploading resume..."
                  : "Submitting application..."}
              </>
            ) : (
              "Submit application"
            )}
          </button>
        </form>
      )}
    </div>
  );
};
