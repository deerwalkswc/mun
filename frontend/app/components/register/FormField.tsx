import React from "react";

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
};

const labelClassName =
  "mb-2 block text-[0.8125rem] font-semibold leading-none text-[#0B2E6B]";

const requiredMarkClassName = "ml-0.5 text-[#1896FC]";

export function FormLabel({
  htmlFor,
  label,
  required = false,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClassName}>
      {label}
      {required ? <span className={requiredMarkClassName}>*</span> : null}
    </label>
  );
}

export function FormField({
  id,
  label,
  required = false,
  children,
  className = "",
}: FormFieldProps) {
  return (
    <div className={`min-w-0 ${className}`}>
      <FormLabel htmlFor={id} label={label} required={required} />
      {children}
    </div>
  );
}

export const inputClassName =
  "h-11 w-full rounded-lg border border-[#D6E4F0] bg-white px-3.5 text-[0.875rem] text-[#0B2E6B] outline-none transition placeholder:text-[#94A8C0] focus:border-[#1896FC] focus:ring-2 focus:ring-[#1896FC]/20";

export const selectClassName = `${inputClassName} appearance-none bg-[length:1rem] bg-[right_0.85rem_center] bg-no-repeat pr-10`;

export const textareaClassName =
  "min-h-[7.5rem] w-full resize-y rounded-lg border border-[#D6E4F0] bg-white px-3.5 py-3 text-[0.875rem] text-[#0B2E6B] outline-none transition placeholder:text-[#94A8C0] focus:border-[#1896FC] focus:ring-2 focus:ring-[#1896FC]/20";

export const selectChevronStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394A8C0' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
} as const;
