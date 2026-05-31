import { User } from "lucide-react";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import AffilatesCart from "../ui/affilatescart";

export default function Brands() {
    return (
        <div
        className="w-full h-full bg-gradient-to-r from-gray-900 to-gray-1200 text-white overflow-hidden">
        <div className="flex w-full h-screen">
           <div className="w-64 h-full">
           <Sidebar/>
           </div>
           <div className="w-full h-full">
           <nav className="flex justify-between w-full h-20"> 
            <p className="m-5 text-2xl font-bold text-gray-400">
                Brands
            </p>
            <div className="m-2 flex flex-col items-center">
                <div  className="flex items-center h-11 w-11 border-2 rounded-full border-gray-400">
                    <span className="flex justify-center w-full"><User/></span>
                </div>
                <div>
                    <p className="text-gray-400">John Doe</p>
                </div>
            </div>
           </nav>
              <div className="w-full h-1 bg-gradient-to-r from-gray-400 to-gray-900">

              </div>
           <div className="w-full h-auto  gap-4 p-4">
            <table className="w-full border-collapse">
                <thead className="bg-gradient-to-r from-gray-700 to-gray-900 text-white"> 
                    <tr>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Company Name</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Product Name</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Price</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Quantity</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">Profit</th>
                        <th className="border-b-2 border-gray-700 p-4 text-left">View</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border-b border-gray-700 p-4">Tesla</td>
                        <td className="border-b border-gray-700 p-4">Solar Panels</td>
                        <td className="border-b border-gray-700 p-4">$500</td>
                        <td className="border-b border-gray-700 p-4">10</td>
                        <td className="border-b border-gray-700 p-4">$5000</td>
                        <td className="border-b border-gray-700 p-4">View</td>
                    </tr>
                    <tr>    
                        <td className="border-b border-gray-700 p-4">Apple</td>
                        <td className="border-b border-gray-700 p-4">iPhones</td>
                        <td className="border-b border-gray-700 p-4">$1000</td>
                        <td className="border-b border-gray-700 p-4">5</td>
                        <td className="border-b border-gray-700 p-4">$5000</td>
                        <td className="border-b border-gray-700 p-4">View</td>
                    </tr>
                    </tbody>
                </table>
                
                </div>
           </div>
              
        </div>
       
        </div>
    );
}