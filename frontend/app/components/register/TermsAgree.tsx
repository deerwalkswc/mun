import { FieldError } from "./FormField";

type TermsAgreeProps = {
  error?: string;
};

export default function TermsAgree({ error }: TermsAgreeProps) {
  return (
    <div>
      <label
        htmlFor="terms"
        className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition ${
          error
            ? "border-red-500 bg-red-50 shadow-[0_0_0_3px_rgba(239,68,68,0.15)]"
            : "border-[#BFDDF5] bg-[#EAF5FF]"
        }`}
      >
        <input
          id="terms"
          name="terms"
          type="checkbox"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "terms-error" : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#023D95]"
        />
        <span className="min-w-0">
          <span className="block text-[0.875rem] font-semibold text-[#0B2E6B]">
            I agree to the Terms &amp; Conditions
            <span className="ml-0.5 text-[#1896FC]">*</span>
          </span>
          <span className="mt-1 block text-[0.75rem] leading-relaxed text-[#5B7394]">
            I confirm that the information provided is accurate.
          </span>
        </span>
      </label>
      <FieldError id="terms-error" message={error} />
    </div>
  );
}
