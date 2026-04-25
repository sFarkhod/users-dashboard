import React from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({
  variant = "primary",
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "px-3 py-2 rounded-md text-sm font-medium transition flex items-center justify-center cursor-pointer";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-black hover:bg-gray-300",
    danger: "bg-red-500 text-white hover:bg-red-600",
    ghost: "bg-transparent hover:bg-gray-100",
  };

  const disabledStyles = "opacity-50 cursor-not-allowed hover:bg-inherit";

  return (
    <button
      {...props}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${
        disabled ? disabledStyles : ""
      } ${className}`}
    />
  );
}
