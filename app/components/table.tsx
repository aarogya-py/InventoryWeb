type TableProps = {
    companyName: string;
    manager : string;
    email : string;
    payment : string;
    sales : string;
}
export default function Table( {companyName, manager, email, payment, sales} : TableProps) {
    return (
        <div className="overflow-x-auto ">
 <table className="w-full border-collapse">
                <thead className="bg-gradient-to-r from-gray-700 to-gray-900 text-white"> 
                    <tr>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Company Name</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Manager</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Email</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Payment</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Sales</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border-b border-gray-700 p-4">{companyName}</td>
                        <td className="border-b border-gray-700 p-4">{manager}</td>
                        <td className="border-b border-gray-700 p-4">{email}</td>
                        <td className="border-b border-gray-700 p-4">{payment}</td>
                        <td className="border-b border-gray-700 p-4">{sales}</td>
                    </tr>
                   
                    </tbody>
                </table>
        </div>
    );
}