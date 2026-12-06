"use client";

import {
  useCallback,
  useEffect,
  useState,
  type FocusEvent,
  type FormEvent,
} from "react";
import MUNLogo from "@/app/assets/icons/MUNLogo";
import UserPlus from "@/app/assets/icons/UserPlus";
import {
  ApiError,
  TURNSTILE_SITE_KEY,
  createRegistration,
  getCommittees,
  type Committee,
} from "@/app/lib";
import {
  FieldError,
  FormField,
  inputClass,
  selectChevronStyle,
  selectClass,
  textareaClass,
} from "./FormField";
import PaymentDetails from "./PaymentDetails";
import TermsAgree from "./TermsAgree";
import TurnstileWidget, { resetTurnstile } from "./TurnstileWidget";
import { experienceOptions, gradeOptions } from "./registerOptions";

type SubmitState = "idle" | "loading" | "success" | "error";

type ChoiceName = "firstChoice" | "secondChoice" | "thirdChoice";

const choiceFields: ReadonlyArray<readonly [ChoiceName, string]> = [
  ["firstChoice", "1st Choice"],
  ["secondChoice", "2nd Choice"],
  ["thirdChoice", "3rd Choice"],
];

type FieldName =
  | "fullName"
  | "email"
  | "contact"
  | "institution"
  | "gradeLevel"
  | "previousExperience"
  | ChoiceName
  | "participationReason"
  | "emergencyContact"
  | "terms";

type FieldErrors = Partial<Record<FieldName | "turnstile", string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validators: Record<FieldName, (value: string) => string | undefined> = {
  fullName: (v) => (v ? undefined : "Enter the delegate's full name."),
  email: (v) => {
    if (!v) return "Enter your email address.";
    if (!EMAIL_PATTERN.test(v)) {
      return "Enter a valid email address, like you@example.com.";
    }
    return undefined;
  },
  contact: (v) => {
    if (!v) return "Enter your contact number.";
    const digits = v.replace(/\D/g, "");
    if (digits.length < 10) {
      return "Contact number must have at least 10 digits.";
    }
    if (digits.length > 10) {
      return "Contact number can't have more than 10 digits.";
    }
    return undefined;
  },
  institution: (v) => (v ? undefined : "Enter your school or college name."),
  gradeLevel: (v) => (v ? undefined : "Select your grade or level."),
  previousExperience: (v) =>
    v ? undefined : "Select your MUN experience level.",
  firstChoice: (v) => (v ? undefined : "Select your 1st choice."),
  secondChoice: (v) => (v ? undefined : "Select your 2nd choice."),
  thirdChoice: (v) => (v ? undefined : "Select your 3rd choice."),
  participationReason: (v) => undefined,
  emergencyContact: (v) => {
    if (!v) return "Enter an emergency contact number.";
    if (!/^[0-9]{10}$/.test(v)) return "Enter a 10-digit phone number.";
    return undefined;
  },
  terms: (v) => (v ? undefined : "You must agree to the Terms & Conditions."),
};

function isFieldName(name: string): name is FieldName {
  return name in validators;
}

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function readControlValue(target: FormControl) {
  if (target instanceof HTMLInputElement && target.type === "checkbox") {
    return target.checked ? "on" : "";
  }
  return target.value.trim();
}

export default function RegisterForm() {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [committeesError, setCommitteesError] = useState<string | null>(null);
  const [committeesLoading, setCommitteesLoading] = useState(true);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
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

  const setFieldError = useCallback(
    (name: keyof FieldErrors, message: string | undefined) => {
      setFieldErrors((prev) => {
        if (prev[name] === message) return prev;
        const next = { ...prev };
        if (message) {
          next[name] = message;
        } else {
          delete next[name];
        }
        return next;
      });
    },
    [],
  );

  const handleTokenChange = useCallback(
    (token: string) => {
      setTurnstileToken(token);
      if (token) setFieldError("turnstile", undefined);
    },
    [setFieldError],
  );

  function handleFormBlur(event: FocusEvent<HTMLFormElement>) {
    const target = event.target as unknown as FormControl;
    if (!target.name || !isFieldName(target.name)) return;
    setFieldError(
      target.name,
      validators[target.name](readControlValue(target)),
    );
  }

  function handleFormChange(event: FormEvent<HTMLFormElement>) {
    const target = event.target as unknown as FormControl;
    if (!target.name || !isFieldName(target.name)) return;
    if (!fieldErrors[target.name]) return;
    setFieldError(
      target.name,
      validators[target.name](readControlValue(target)),
    );
  }

  function invalidProps(name: FieldName) {
    return {
      "aria-invalid": fieldErrors[name] ? true : undefined,
      "aria-describedby": fieldErrors[name] ? `${name}-error` : undefined,
    } as const;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const get = (key: string) => String(formData.get(key) ?? "").trim();
    const termsAccepted = formData.get("terms") === "on";

    const values = {
      fullName: get("fullName"),
      email: get("email"),
      contact: get("contact"),
      institution: get("institution"),
      gradeLevel: get("gradeLevel"),
      previousExperience: get("previousExperience"),
      participationReason: get("participationReason"),
      dietaryRequirements: get("dietaryRequirements"),
      emergencyContact: get("emergencyContact"),
      firstChoice: get("firstChoice"),
      secondChoice: get("secondChoice"),
      thirdChoice: get("thirdChoice"),
    };

    const lookup: Record<FieldName, string> = {
      fullName: values.fullName,
      email: values.email,
      contact: values.contact,
      institution: values.institution,
      gradeLevel: values.gradeLevel,
      previousExperience: values.previousExperience,
      firstChoice: values.firstChoice,
      secondChoice: values.secondChoice,
      thirdChoice: values.thirdChoice,
      participationReason: values.participationReason,
      emergencyContact: values.emergencyContact,
      terms: termsAccepted ? "on" : "",
    };

    const errors: FieldErrors = {};
    (Object.keys(validators) as FieldName[]).forEach((name) => {
      const message = validators[name](lookup[name]);
      if (message) errors[name] = message;
    });

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      errors.turnstile = "Please complete the verification.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitState("idle");
      setSubmitMessage(null);

      requestAnimationFrame(() => {
        const first = form.querySelector<HTMLElement>('[aria-invalid="true"]');
        const target =
          first ??
          (errors.turnstile
            ? document.getElementById("turnstile-field")
            : null);
        if (!target) return;
        const rect = target.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
      return;
    }

    setFieldErrors({});
    setSubmitState("loading");
    setSubmitMessage(null);

    try {
      await createRegistration({
        ...values,
        termsAccepted,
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
    <section className="relative z-1 w-full px-4 pt-6 sm:px-5 sm:pt-8 md:px-6 md:pt-10 lg:px-8">
      <form
        onSubmit={handleSubmit}
        onBlur={handleFormBlur}
        onChange={handleFormChange}
        noValidate
        className="relative w-full overflow-hidden rounded-2xl border border-[#D6E4F0] bg-white px-4 py-7 shadow-[0_0.75rem_2rem_rgba(4,48,107,0.08)] sm:px-6 sm:py-9 md:px-8 md:py-10 lg:px-10"
      >
        <div
          className="pointer-events-none absolute -right-6 -top-3 opacity-[0.08] sm:-right-4 sm:-top-2"
          aria-hidden="true"
        >
          <MUNLogo
            width={220}
            height={200}
            className="h-28 w-auto sm:h-36 md:h-44"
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
          <FormField
            id="fullName"
            label="Delegate's Full Name"
            required
            error={fieldErrors.fullName}
          >
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="Enter your full name"
              className={inputClass(!!fieldErrors.fullName)}
              {...invalidProps("fullName")}
            />
          </FormField>

          <FormField
            id="email"
            label="Email Address"
            required
            error={fieldErrors.email}
          >
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={100}
              autoComplete="email"
              placeholder="you@example.com"
              className={inputClass(!!fieldErrors.email)}
              {...invalidProps("email")}
            />
          </FormField>

          <FormField
            id="contact"
            label="Contact Number"
            required
            error={fieldErrors.contact}
          >
            <input
              id="contact"
              name="contact"
              type="tel"
              required
              maxLength={100}
              autoComplete="tel"
              placeholder="+977 98XXXXXXXX"
              className={inputClass(!!fieldErrors.contact)}
              {...invalidProps("contact")}
            />
          </FormField>

          <FormField
            id="institution"
            label="School / College Name"
            required
            error={fieldErrors.institution}
          >
            <input
              id="institution"
              name="institution"
              type="text"
              required
              maxLength={100}
              placeholder="Enter your school or college"
              className={inputClass(!!fieldErrors.institution)}
              {...invalidProps("institution")}
            />
          </FormField>

          <FormField
            id="gradeLevel"
            label="Grade / Level"
            required
            error={fieldErrors.gradeLevel}
          >
            <select
              id="gradeLevel"
              name="gradeLevel"
              required
              defaultValue=""
              className={selectClass(!!fieldErrors.gradeLevel)}
              style={selectChevronStyle}
              {...invalidProps("gradeLevel")}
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
            error={fieldErrors.previousExperience}
          >
            <select
              id="previousExperience"
              name="previousExperience"
              required
              defaultValue=""
              className={selectClass(!!fieldErrors.previousExperience)}
              style={selectChevronStyle}
              {...invalidProps("previousExperience")}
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
            {choiceFields.map(([name, placeholder]) => (
              <div key={name} className="min-w-0">
                <select
                  id={name}
                  name={name}
                  required
                  defaultValue=""
                  disabled={committeesLoading || committees.length === 0}
                  aria-label={placeholder}
                  className={selectClass(!!fieldErrors[name])}
                  style={selectChevronStyle}
                  {...invalidProps(name)}
                >
                  <option value="" disabled>
                    {committeesLoading ? "Loading..." : placeholder}
                  </option>
                  {committees.map((committee) => (
                    <option
                      key={`${name}-${committee.id}`}
                      value={committee.id}
                    >
                      {committee.code}
                    </option>
                  ))}
                </select>
                <FieldError id={`${name}-error`} message={fieldErrors[name]} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <FormField
            id="participationReason"
            label="Why do you want to participate?"
            error={fieldErrors.participationReason}
          >
            <textarea
              id="participationReason"
              name="participationReason"
              maxLength={500}
              rows={5}
              placeholder="Tell us about your motivation..."
              className={textareaClass(!!fieldErrors.participationReason)}
              {...invalidProps("participationReason")}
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
              placeholder="e.g. Vegetarian, Non-Vegetarian"
              className={inputClass()}
            />
          </FormField>

          <FormField
            id="emergencyContact"
            label="Emergency Contact"
            required
            error={fieldErrors.emergencyContact}
          >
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
              className={inputClass(!!fieldErrors.emergencyContact)}
              {...invalidProps("emergencyContact")}
            />
          </FormField>
        </div>

        <div className="mt-8 space-y-5">
          <PaymentDetails />
          <TermsAgree error={fieldErrors.terms} />
          <div
            id="turnstile-field"
            className={`rounded-xl transition ${
              fieldErrors.turnstile
                ? "border border-red-500 bg-red-50 p-3 shadow-[0_0_0_3px_rgba(239,68,68,0.15)]"
                : ""
            }`}
          >
            <TurnstileWidget onTokenChange={handleTokenChange} />
            <FieldError id="turnstile-error" message={fieldErrors.turnstile} />
          </div>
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
            disabled={submitState === "loading"}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-linear-to-t from-[#011D5A] to-[#023D95] px-8 text-[0.875rem] font-bold text-white shadow-[0_0.5rem_1.25rem_rgba(1,29,90,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:px-10 sm:text-base"
          >
            <UserPlus className="h-4 w-4" />
            {submitState === "loading" ? "SUBMITTING..." : "REGISTER NOW"}
          </button>
        </div>
      </form>
    </section>
  );
}
