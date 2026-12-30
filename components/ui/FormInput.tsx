import React from "react";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: React.ReactNode;
}

const inputClassName =
  "w-full rounded-xl border border-white/10 bg-ink/60 px-3.5 py-2.5 text-sm text-chalk placeholder:text-mist/40 outline-none transition-colors focus:border-azure focus:ring-2 focus:ring-azure/25";

export const FormInput: React.FC<FormInputProps> = ({ label, className = "", ...props }) => {
  return (
    <div>
      {label && (
        <label className="mb-1.5 block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-mist">
          {label}
        </label>
      )}
      <input className={`${inputClassName} ${className}`} {...props} />
    </div>
  );
};

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  className = "",
  children,
  ...props
}) => {
  return (
    <div>
      {label && (
        <label className="mb-1.5 block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-mist">
          {label}
        </label>
      )}
      <select className={`${inputClassName} ${className}`} {...props}>
        {children}
      </select>
    </div>
  );
};
