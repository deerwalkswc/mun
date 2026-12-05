"use client";

import { useEffect, useState, type FormEvent } from "react";
import MUNLogo from "@/app/assets/icons/MUNLogo";
import UserPlus from "@/app/assets/icons/UserPlus";
import {
  ApiError,
  createRegistration,
  getCommittees,
  type Committee,
} from "@/app/lib";
import {
  FormField,
  inputClassName,
  selectChevronStyle,
  selectClassName,
  textareaClassName,
} from "./FormField";
import PaymentDetails from "./PaymentDetails";
import TermsAgree from "./TermsAgree";
import TurnstileWidget, { resetTurnstile } from "./TurnstileWidget";
import { experienceOptions, gradeOptions } from "./registerOptions";

type SubmitState = "idle" | "loading" | "success" | "error";

export default function RegisterForm() {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [committeesError, setCommitteesError] = useState<string | null>(null);
  const [committeesLoading, setCommitteesLoading] = useState(true);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCommittees() {
      setCommitteesLoading(true);
      setCommitteesError(null);

      try {
        const data = await getCommittees();
        if (!cancelled) {
          setCommittees(data);
        }
      } catch (error) {
        if (!cancelled) {
          let message =
            "Could not load committees. Please refresh and try again.";
          if (error instanceof ApiError) {
            message = error.detail;
          } else if (
            error instanceof DOMException &&
            error.name === "TimeoutError"
          ) {
            message = "Timed out loading committees. Is the API running?";
          } else if (error instanceof TypeError) {
            message =
              "Could not reach the API. Check NEXT_PUBLIC_API_BASE_URL and that the backend is running.";
          }
          setCommitteesError(message);
        }
      } finally {
        if (!cancelled) {
          setCommitteesLoading(false);
        }
      }
    }

    void loadCommittees();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitState("loading");
    setSubmitMessage(null);

    try {
      await createRegistration({
        fullName: String(formData.get("fullName") ?? ""),
        email: String(formData.get("email") ?? ""),
        contact: String(formData.get("contact") ?? ""),
        institution: String(formData.get("institution") ?? ""),
        gradeLevel: String(formData.get("gradeLevel") ?? ""),
        previousExperience: String(formData.get("previousExperience") ?? ""),
        firstChoice: String(formData.get("firstChoice") ?? ""),
        secondChoice: String(formData.get("secondChoice") ?? ""),
        thirdChoice: String(formData.get("thirdChoice") ?? ""),
        participationReason: String(formData.get("participationReason") ?? ""),
        dietaryRequirements: String(formData.get("dietaryRequirements") ?? ""),
        emergencyContact: String(formData.get("emergencyContact") ?? ""),
        termsAccepted: formData.get("terms") === "on",
        turnstileToken,
      });

      form.reset();
      setTurnstileToken("");
      resetTurnstile();
      setSubmitState("success");
      setSubmitMessage(
        "Registration submitted successfully. Payment details will be emailed to you.",
      );
    } catch (error) {
      resetTurnstile();
      setTurnstileToken("");
      setSubmitState("error");
      setSubmitMessage(
        error instanceof ApiError
          ? error.detail
          : "Registration failed. Please try again.",
      );
    }
  }

  return (
    <section className="relative z-[1] w-full px-4 pt-6 sm:px-5 sm:pt-8 md:px-6 md:pt-10 lg:px-8">
      <form
        onSubmit={handleSubmit}
        className="relative w-full overflow-hidden rounded-2xl border border-[#D6E4F0] bg-white px-4 py-7 shadow-[0_0.75rem_2rem_rgba(4,48,107,0.08)] sm:px-6 sm:py-9 md:px-8 md:py-10 lg:px-10"
      >
        <div
          className="pointer-events-none absolute -right-6 -top-3 opacity-[0.08] sm:-right-4 sm:-top-2"
          aria-hidden="true"
        >
          <MUNLogo
            width={220}
            height={200}
            className="h-28 w-auto sm:h-36 md:h-[11rem]"
          />
        </div>

        <div className="relative flex items-center gap-3">
          <span className="h-px w-8 bg-[#1896FC] sm:w-10" aria-hidden="true" />
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#1E63D6]">
            Registration Form
          </p>
        </div>

        <h2 className="relative mt-3 text-[clamp(1.5rem,4vw,2rem)] font-bold leading-tight tracking-[-0.03em] text-[#0B2E6B]">
          Delegate Information
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-5">
          <FormField id="fullName" label="Delegate's Full Name" required>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="Enter your full name"
              className={inputClassName}
            />
          </FormField>

          <FormField id="email" label="Email Address" required>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={100}
              autoComplete="email"
              placeholder="you@example.com"
              className={inputClassName}
            />
          </FormField>

          <FormField id="contact" label="Contact Number" required>
            <input
              id="contact"
              name="contact"
              type="tel"
              required
              maxLength={100}
              autoComplete="tel"
              placeholder="+977 98XXXXXXXX"
              className={inputClassName}
            />
          </FormField>

          <FormField id="institution" label="School / College Name" required>
            <input
              id="institution"
              name="institution"
              type="text"
              required
              maxLength={100}
              placeholder="Enter your school or college"
              className={inputClassName}
            />
          </FormField>

          <FormField id="gradeLevel" label="Grade / Level" required>
            <select
              id="gradeLevel"
              name="gradeLevel"
              required
              defaultValue=""
              className={selectClassName}
              style={selectChevronStyle}
            >
              <option value="" disabled>
                Select your grade or level
              </option>
              {gradeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="previousExperience"
            label="Previous MUN Experience"
            required
          >
            <select
              id="previousExperience"
              name="previousExperience"
              required
              defaultValue=""
              className={selectClassName}
              style={selectChevronStyle}
            >
              <option value="" disabled>
                Select experience level
              </option>
              {experienceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-[0.8125rem] font-semibold leading-none text-[#0B2E6B]">
            Committee Preference (1st, 2nd, 3rd)
            <span className="ml-0.5 text-[#1896FC]">*</span>
          </p>

          {committeesError ? (
            <p className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[0.75rem] text-red-700">
              {committeesError}
            </p>
          ) : null}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(
              [
                ["firstChoice", "1st Choice"],
                ["secondChoice", "2nd Choice"],
                ["thirdChoice", "3rd Choice"],
              ] as const
            ).map(([name, placeholder]) => (
              <select
                key={name}
                id={name}
                name={name}
                required
                defaultValue=""
                disabled={committeesLoading || committees.length === 0}
                aria-label={placeholder}
                className={selectClassName}
                style={selectChevronStyle}
              >
                <option value="" disabled>
                  {committeesLoading ? "Loading..." : placeholder}
                </option>
                {committees.map((committee) => (
                  <option key={`${name}-${committee.id}`} value={committee.id}>
                    {committee.code}
                  </option>
                ))}
              </select>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <FormField
            id="participationReason"
            label="Why do you want to participate?"
            required
          >
            <textarea
              id="participationReason"
              name="participationReason"
              required
              maxLength={500}
              rows={5}
              placeholder="Tell us about your motivation..."
              className={textareaClassName}
            />
          </FormField>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-6">
          <FormField id="dietaryRequirements" label="Dietary Requirements">
            <input
              id="dietaryRequirements"
              name="dietaryRequirements"
              type="text"
              maxLength={500}
              placeholder="e.g. Vegetarian, gluten-free"
              className={inputClassName}
            />
          </FormField>

          <FormField id="emergencyContact" label="Emergency Contact" required>
            <input
              id="emergencyContact"
              name="emergencyContact"
              type="tel"
              required
              inputMode="numeric"
              maxLength={10}
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              placeholder="98XXXXXXXX"
              className={inputClassName}
            />
          </FormField>
        </div>

        <div className="mt-8 space-y-5">
          <PaymentDetails />
          <TermsAgree />
          <TurnstileWidget onTokenChange={setTurnstileToken} />
        </div>

        {submitMessage ? (
          <p
            role="status"
            className={`mt-5 rounded-lg px-3 py-2 text-center text-[0.8125rem] ${
              submitState === "success"
                ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {submitMessage}
          </p>
        ) : null}

        <p className="mt-6 text-center text-[0.75rem] text-[#7A8FA8]">
          Your information will be used only for event registration and
          coordination.
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="submit"
            disabled={
              submitState === "loading" ||
              committeesLoading ||
              committees.length === 0
            }
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-t from-[#011D5A] to-[#023D95] px-8 text-[0.875rem] font-bold text-white shadow-[0_0.5rem_1.25rem_rgba(1,29,90,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:px-10 sm:text-base"
          >
            <UserPlus className="h-4 w-4" />
            {submitState === "loading" ? "SUBMITTING..." : "REGISTER NOW"}
          </button>
        </div>
      </form>
    </section>
  );
}
