import { text } from "stream/consumers";
const variantStyles: Record<Variant, string> = {
   primary: "bg-gradient-to-r from-gray-400 to-gray-900 text-white",
   secondary: "bg-gradient-to-r from-gray-400 to-black text-white",
  };
type elementProps = {
    text: string,
    heading: string,
    status: string,
    variant?: Variant,
    disabled?: boolean,
    className?: string,
}
type Variant = "primary" | "secondary";
export default function Elements({
    text,
    heading,
    status,
    variant = "primary",
    disabled = false,
    className="",

}: elementProps) {
    return (
        <div className={`flex flex-col gap-2 p-4 rounded-xl shadow-md transition duration-200 
         bg-gradient-to-r from-gray-700 to-gray-900 text-white
         hover:border-1
        h-60
        m-2
        ${className}`}>
            <div>
                <h1 className="text-2xl font-bold">
                  {heading}
                </h1>
            </div>
            <hr />
            <div className="flex justify-between">
                <div>
                    <p>
                        {text}
                    </p>
                </div>
                <div>
                    <button
                        className="bg-green-700 opacity-20 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-xl w-28 h-8 flex justify-center items-center"
                        disabled={disabled}
                    >
                        <p className="">
                           {status}
                        </p>
                    </button>
                </div>
            </div>
        </div>
    );
}