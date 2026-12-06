import React from "react";

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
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

export function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-[0.75rem] font-medium leading-snug text-red-600"
    >
      <svg
        className="mt-px h-3.5 w-3.5 shrink-0"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM9 6a1 1 0 0 1 2 0v4a1 1 0 1 1-2 0V6Zm1 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
          clipRule="evenodd"
        />
      </svg>
      <span>{message}</span>
    </p>
  );
}

export function FormField({
  id,
  label,
  required = false,
  error,
  children,
  className = "",
}: FormFieldProps) {
  return (
    <div className={`min-w-0 ${className}`}>
      <FormLabel htmlFor={id} label={label} required={required} />
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

const fieldBase =
  "w-full rounded-lg border px-3.5 text-[0.875rem] text-[#0B2E6B] outline-none transition placeholder:text-[#94A8C0] focus:ring-2";

const fieldOk =
  "border-[#D6E4F0] bg-white focus:border-[#1896FC] focus:ring-[#1896FC]/20";

const fieldInvalid =
  "border-red-500 bg-red-50 shadow-[0_0_0_3px_rgba(239,68,68,0.15)] focus:border-red-500 focus:ring-red-500/30";

export const inputClass = (hasError = false) =>
  `h-11 ${fieldBase} ${hasError ? fieldInvalid : fieldOk}`;

export const selectClass = (hasError = false) =>
  `${inputClass(hasError)} appearance-none bg-[length:1rem] bg-[right_0.85rem_center] bg-no-repeat pr-10`;

export const textareaClass = (hasError = false) =>
  `min-h-[7.5rem] resize-y py-3 ${fieldBase} ${hasError ? fieldInvalid : fieldOk}`;

// Kept for any other file that still imports the old constants.
export const inputClassName = inputClass();
export const selectClassName = selectClass();
export const textareaClassName = textareaClass();

export const selectChevronStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394A8C0' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
} as const;