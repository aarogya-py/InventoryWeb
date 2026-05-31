import { User } from "lucide-react";
import Sidebar from "../components/sidebar";
import DocumentCard from "@/app/ui/documentcart";

export default function Notes_doc() {
    return (
        <div
        className="w-full h-full bg-gradient-to-r from-gray-900 to-gray-1200 text-white overflow-hidden">
        <div className="flex w-full h-screen">
           <div className="w-64 h-full">
           <Sidebar/>
           </div>
           <div className="w-full h-full">
           <nav className="flex justify-between w-full h-20"> 
            <p className="m-5 text-2xl font-bold">
                Notes & Documents
            </p>
            <div className="m-5">
                <div  className="flex items-center h-11 w-11 border-2 rounded-full">
                    <span className="flex justify-center w-full"><User/></span>
                </div>
                <div>
                    <p>John Doe</p>
                </div>
            </div>
           </nav>
           <div className="w-full h-auto grid grid-cols-4 gap-4 p-4">
                <DocumentCard
                title="Meeting Notes - 2024-06-01"
                date="June 1, 2024" 
                previewText="Summary of the meeting held on June 1st, 2024. Discussed project timelines and deliverables."
                />
                <DocumentCard
                title="Project Plan - Q3 2024"
                date="June 15, 2024" 
                previewText="Overview of the project plan for Q3 2024. Includes milestones, tasks, and deliverables."
                />
                <DocumentCard
                title="Sales Report - 2024"
                date="July 1, 2024" 
                previewText="Summary of sales performance in 2024. Includes sales volume, revenue, and customer satisfaction."
                />
                </div>
           </div>
              
        </div>
       
        </div>
    );
}