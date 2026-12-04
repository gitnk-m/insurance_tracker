import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function AppLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    return (
        <>
            <div className="flex h-screen">
                <aside className={`bg-emerald-800 text-white w-56 p-4 pr-0 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="p-4 w-full flex justify-start items-center mb-10">
                        <img src={"../images/LogoDark.png"} alt="Insurance Tracker" className="w-3/4" />
                    </div>
                    <nav className="flex flex-col w-full ">
                        <ul className="flex flex-col align-end w-full">
                            <li className="mb-2 w-full">
                                <NavLink href="/" className="block py-2 px-4 rounded hover:bg-emerald-700 w-full flex justify-end">Dashboard</NavLink>
                            </li>
                            <li className="mb-2">
                                <NavLink href="/follow-ups" className="block py-2 px-4 rounded hover:bg-emerald-700 w-full flex justify-end">Follow Ups</NavLink>
                            </li>
                            <li className="mb-2">
                                <NavLink href="/policies" className="block py-2 px-4 rounded hover:bg-emerald-700 w-full flex justify-end">Policies</NavLink>
                            </li>
                            <li className="mb-2">
                                <NavLink href="/import" className="block py-2 px-4 rounded hover:bg-emerald-700 w-full flex justify-end">Import</NavLink>
                            </li>
                            <li className="mb-2">
                                <NavLink href="/settings" className="block py-2 px-4 rounded hover:bg-emerald-700 w-full flex justify-end">Settings</NavLink>
                            </li>
                        </ul>
                    </nav>
                </aside>
                <main>
                    <Outlet/>
                </main>
            </div>
        </>
    )
}