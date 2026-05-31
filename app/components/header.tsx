import { Bell, Search, User } from "lucide-react";
export default function Header(){
    return(
        <div className="">
            <div className="flex justify-between items-center w-full h-20 ">
            <div className="flex justify-center m-3 relative">
                <input type="Search"  className="border-2 rounded-xl m-2 h-10 w-60 border-gray-400"/>
            <div className="absolute right-0  mr-4">
                
                <Search className="mt-4  border-gray-400" onClick={
                    () => {
                        console.log("clicked")
                    }
                }/>
            </div>

            </div>
                <span className="flex items-center"><Bell className=""/></span>
            <div className="flex gap-3">
                <div className="mr-12">
                    <div className="flex items-center h-11 w-11 border-2 border-gray-400 rounded-full">
                        <span className="flex justify-center w-full"><User/></span>
                    </div>
                    <div>
                        <span className="flex justify-center text-xs text-gray-400">Aarogya</span>
                    </div>
                </div>
                
            </div>
            
        </div>
        <div className="h-1 bg-gradient-to-r from-gray-400 to-gray-900">
        </div>
        </div>
    )
}