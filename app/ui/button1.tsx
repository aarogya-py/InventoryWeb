import React from "react";

type ButtonProps = {
  text: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
  disabled?: boolean;
  className?: string;
};

export default function Button1({
  text,
  icon,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        hover:shadow-lg
        h-10
       
        m-2
        flex items-center gap-2 px-4 py-2 rounded-lg
        font-medium transition duration-200
        ${variant === "primary" ? " hover:bg-gradient-to-r from-teal-400 to-blue-600" : ""}
        ${variant === "secondary" ? "bg-gray-200 text-black hover:bg-gray-300" : ""}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{text}</span>
    </button>
  );
}