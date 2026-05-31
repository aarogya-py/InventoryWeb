type cartProps = {
    companyName: string;
    managerName: string;
    email: string;
    status: string;
    sales: string;
    brandInrolled: string;
    monthlyStock: string;
    className?: string;
};

export default function AffilatesCart({companyName, managerName, email, status, sales, brandInrolled, monthlyStock}: cartProps) {
    return (
        <div className="flex flex-col text-gray-300 justify-center   border-2 border-gray-700 rounded-lg p-6  bg-gradient-to-r from-gray-800 to-gray-900
       text-white w-auto h-62">
            <h1 className="text-2xl font-bold text-center">{companyName}</h1>
            <p className="text-gray-400">Manager: &nbsp;&nbsp;{managerName}</p>
            <p className="text-gray-400">Email: &nbsp;&nbsp;{email}</p>
            <p className="text-gray-400 ">Status: &nbsp;&nbsp;<span className="text-xs p-1 border-2 border-gray-700 rounded-lg ">{status}</span></p>
            <p className="text-gray-400">Sales: &nbsp;&nbsp;{sales}</p>
            <p className="text-gray-400">Brand Inrolled: &nbsp;&nbsp;{brandInrolled}</p>
            <p className="text-gray-400">Monthly Stock: &nbsp;&nbsp;{monthlyStock}</p>
        </div>
    );
}