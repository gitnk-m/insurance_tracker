import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import TopBar from "@/components/TopBar";

const NAV_ITEMS = [
    {to:"/", label:"Dashboard", end:true},
    {to:"/follow-ups", label:"Follow Ups"},
    {to:"/policies", label:"Policies"},
    {to:"/import", label:"Import"},
    {to:"/settings", label:"Settings"}
]

export default function AppLayout() {
    const { logout } = useAuth();
    const [loggingOut, setLoggingOut] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const handleLogout = async() =>{
        try{
            setLoggingOut(true)
            await logout()
            console.log("in")
        }finally{
            setLoggingOut(false)
        }
    }

    return (
        <div className="flex h-screen w-screen">
            <aside className={`bg-emerald-800 h-full text-white w-52 p-4 pr-0 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} items-start flex flex-col`}>
                <div className="p-4 w-full flex justify-start items-center mb-10">
                    <img src={"/images/LogoDark.png"} alt="Insurance Tracker" className="w-3/4" />
                </div>
                <nav className="flex flex-col w-full">
                    <ul className="flex flex-col w-full">
                        {NAV_ITEMS.map(item => <li key={item.to} className="mb-1 w-full">
                            <NavLink 
                                to={item.to} end={item.end}
                                className={({ isActive }) =>
                                    `flex w-full justify-end py-1 px-4 rounded-l-md transition-colors ${
                                    isActive
                                        ? 'bg-emerald-200 text-emerald-800 font-semibold'
                                        : 'hover:bg-emerald-700'
                                    }`
                                }
                                >
                                    {item.label}
                            </NavLink>
                        </li>)}
                    </ul>
                </nav>
                <div className="w-full p-4 mt-auto ">
                    <button
                        className="py-2 px-4 rounded bg-emerald-950 hover:bg-red-700 w-full cursor-pointer transition-colors duration-100"
                        onClick={handleLogout}>
                        {loggingOut ? 'Logging out...' : 'Logout'}
                    </button>
                </div>
            </aside>
            <main className={`flex flex-col flex-1 overflow-auto bg-emerald-200 h-full w-full`}>
                <TopBar/>
                <Outlet/>
            </main>
        </div>
    )
}