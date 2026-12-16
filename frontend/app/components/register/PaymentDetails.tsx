export default function PaymentDetails() {
  return (
    <div className="rounded-xl border border-[#D6E4F0] bg-[#F7FBFE] px-4 py-4 sm:px-5">
      <p className="text-[0.8125rem] font-semibold text-[#0B2E6B]">
        Registration Fee
        <span className="ml-0.5 text-[#1896FC]">*</span>
      </p>

      <p className="mt-3 text-[0.875rem] font-medium text-[#0B2E6B]">
        NPR 3,500
      </p>

      <p className="mt-3 text-[0.75rem] leading-relaxed text-[#5B7394]">
        Further details regarding payment, including the payment procedure and
        instructions, will be shared via email after registration.
      </p>
    </div>
  );
}
