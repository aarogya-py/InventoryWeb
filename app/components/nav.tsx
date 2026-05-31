export default function Nav() {
    return <div className="m-2 flex  justify-between text-gray-400">
        <div className="text-2xl flex items-center">
            <h1 className="font-bold">Admin Dashboard</h1>
        </div>
        <div>
            <nav className="text-gray-400">
                <ul className="flex">
                    <li className="h-10 w-32  flex justify-center items-center hover:bg-gradient-to-r from-teal-400 to-blue-600 rounded-xl">
                        <a href="#">Home</a>
                    </li>
                    <li className="h-10 w-32  flex justify-center items-center hover:bg-gradient-to-r from-teal-400 to-blue-600 rounded-xl">
                    <a href="#">Affilates</a>
                    </li>
                    <li className="h-10 w-32  flex justify-center items-center hover:bg-gradient-to-r from-teal-400 to-blue-600 rounded-xl">
                    <a href="#">Affilates</a>
                    </li>
                </ul>
            </nav>
        </div>
    </div>;
}