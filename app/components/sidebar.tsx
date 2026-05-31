"use client";
import { useRouter } from "next/navigation";
import {Home,LogOut,Upload,Building2,ChartColumn,NotebookPen,BlocksIcon} from "lucide-react";
import Button1 from "../ui/button1";
export default function Sidebar() {
    const router = useRouter();
    return (
    <div className=" bg-gradient-to-r from-gray-900 to-gray-1200 h-screen text-gray-300">
        <div className="flex justify-center h-20 w-full">
            <h1 className="text-2xl font-bold m-5" >AK.</h1>
        </div>
        <div className="h-1 bg-gray-400">      
        </div>
        <div>
        <div>
            <ol>    
                <li>
                <Button1
                className="w-60"
                 text="Home" 
                 icon={<span><Home/></span>}
                 onClick={() => {
                    router.push("/");
                 }}
                 />
                </li>
                <li>
                    <Button1
                    className="w-60"
                    text="Affilates"
                    icon={<span><Building2/></span>}
                    onClick={() => {
                        router.push("/Affilates");
                    }}
                    />
                </li>
                <li>
                    <Button1
                    className="w-60"
                    text="Progress"
                    icon={<span><ChartColumn/></span>}
                    onClick={() => {}}
                    />
                </li>
                <li>
                    <Button1
                    className="w-60"
                    text="Upload"
                    icon={<span><Upload/></span>}
                    onClick={() => {
                        router.push("/upload");
                    }}
                    />
                </li>
                <li>
                    <Button1
                    className="w-60"
                    text="Notes and Docs"
                    icon={<span><NotebookPen/></span>}
                    onClick={() => {router.push("/Notes_doc");}}
                    />
                </li>
                <li>
                    <Button1
                    className="w-60"
                    text="Brands"
                    icon={<span><BlocksIcon/></span>}
                    onClick={() => {router.push("/Brands");}}
                    />
                </li>
                <li>
                    <Button1
                    className="w-60"
                    text="Logout"
                    icon={<span><LogOut/></span>}
                    onClick={() => {}}
                    />
                </li>
           
            </ol>
            </div>
            
        </div>
    </div>
    );
}