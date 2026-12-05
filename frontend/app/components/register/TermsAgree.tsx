export default function TermsAgree() {
  return (
    <label
      htmlFor="terms"
      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#BFDDF5] bg-[#EAF5FF] px-4 py-3.5"
    >
      <input
        id="terms"
        name="terms"
        type="checkbox"
        required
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
  );
}
