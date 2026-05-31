import { User } from "lucide-react";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import AffilatesCart from "../ui/affilatescart";

export default function Affilates() {
    return (
        <div
        className="w-full h-full bg-gradient-to-r from-gray-900 to-gray-1200 text-white overflow-hidden ">
        <div className="flex w-full h-screen">
           <div className="w-64 h-full">
           <Sidebar/>
           </div>
           <div className="w-full h-full">
           <nav className="flex justify-between w-full h-20"> 
            <p className="m-5 text-2xl font-bold text-gray-400">
                Affilates
            </p>
            <div className="m-2 flex flex-col items-center">
                <div  className="flex items-center h-11 w-11 border-2 border-gray-400 rounded-full">
                    <span className="flex justify-center w-full"><User/></span>
                </div>
                <div className="flex justify-center">
                    <p className=" text-gray-400 ml-">John Doe</p>
                </div>
            </div>
            
           </nav>
           <div className="w-full h-1 bg-gradient-to-r from-gray-400 to-gray-900">

           </div>
           <div className="w-full h-auto grid grid-cols-4 gap-4 p-4">
                <AffilatesCart
                companyName="Tesla"
                managerName="Elon Musk"
                email="elon.musk@tesla.com"
                status="Active"
                sales="10000"
                brandInrolled="Solar Panels"
                monthlyStock="500"
                />
                <AffilatesCart
                companyName="Apple"
                managerName="Tim Cook"
                email="tim.cook@apple.com"
                status="Active"
                sales="10000"
                brandInrolled="iPhones"
                monthlyStock="500"
                />
                <AffilatesCart
                companyName="Amazon"
                managerName="Jeff Bezos"
                email="jeff.bezos@amazon.com"
                status="Active"
                sales="10000"
                brandInrolled="Laptops"
                monthlyStock="500"
                />
                <AffilatesCart
                companyName="Google"
                managerName="Sundar Pichai"
                email="sundar.pichai@google.com"
                status="Active"
                sales="10000"
                brandInrolled="Smartphones"
                monthlyStock="500"
                />
           </div>
           <div className="w-full h-auto grid grid-cols-4 gap-4 p-4">
                <AffilatesCart
                companyName="Tesla"
                managerName="Elon Musk"
                email="elon.musk@tesla.com"
                status="Active"
                sales="10000"
                brandInrolled="Solar Panels"
                monthlyStock="500"
                />
                </div>
           </div>
              
        </div>
       
        </div>
    );
}