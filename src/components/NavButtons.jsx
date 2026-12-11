import { useState } from "react"
import { useLocation, NavLink } from "react-router-dom"
import { Button } from "@/components/ui/button";


export const AddPolicy = () =>{
    return(
        <Button
            render={<NavLink  to="/policies/new"/>}
            className="w-30 bg-emerald-400 text-emerald-950 hover:bg-emerald-950 hover:text-white"
        >
            Add Policy
        </Button>
    )
}


const PAGE_LINKS ={
            policies:[<AddPolicy/>]
        }
export const TopBarButton = () => {
        const location = useLocation()
        const path = location.pathname.split("/")[1]
        if (path==="policies"){
            return(
                <nav className="h-full mr-32">
                    <ul className="flex h-full gap-x-[8px]">
                        {PAGE_LINKS[path].map((item) =><li key={item}>{item}</li>)}
                    </ul>
                </nav>
            )
        }
    }