type Variant = "first" | "second" | "third" | "fourth";

type StatProps = {
  text: string;
  icon?: React.ReactNode;
  value: string;
  rate: string;
  month: string;
  variant?: Variant;
  disabled?: boolean;
  className?: string;
};

const variantStyles: Record<Variant, string> = {
  first: "bg-gradient-to-r from-teal-400 to-blue-600 text-white",
  second: "bg-gradient-to-r from-purple-400 to-purple-600 text-white",
  third: "bg-gradient-to-r from-pink-400 to-pink-600 text-white",
  fourth: "bg-gradient-to-r from-orange-400 to-orange-600 text-white",
};

export default function Stat({
  text,
  icon,
  value,
  rate,
  month,
  variant = "first",
  disabled = false,
  className = "",
}: StatProps) {
  return (
    <div
      className={`
        flex flex-col justify-between
        h-32 w-76 flex flex-col gap-2 p-4 rounded-xl shadow-md
        transition duration-200
        ${variantStyles[variant]}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      
      <div className="flex items-center gap-2">
        {icon && <span>{icon}</span>}
        <span className="font-medium">{text}</span>
      </div>
      <hr />
      <div className="flex justify-between">
      <div className="text-2xl font-bold">{value}</div>

      <div className="flex flex-col text-sm opacity-80">
        <span>{month}</span>
        <span>{rate}</span>
      </div>
      </div>
    </div>
  );
}