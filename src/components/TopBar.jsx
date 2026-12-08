import { useState } from "react"
import { ButtonGroup } from "@/components/ui/button-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NavLink, useLocation } from "react-router-dom";


const SEARCHFIELDITEMS = [
        {label:"Insured Name", value:"insured_name"},
        {label:"Phone", value:"phone"},
        {label:"Reg No.", value:"reg_no"},
        {label:"Policy No.", value:"policy_no"},
    ]

const TopBarButton = () => {
        const location = useLocation()
        const path = location.pathname.split("/")[1]
        const pageLinks ={
            policies:[{
                to:"/policies/new",
                label:"Add Policy"
            }]
        }


        if (path==="policies"){
            return(
                <nav className="h-full mr-32">
                    <ul className="flex h-full gap-x-[8px]">
                        {pageLinks[path].map(item => <li key={item.to}>
                            <Button
                                render={<NavLink 
                                    to={item.to}/>}
                                className="w-30 bg-emerald-200 text-emerald-950 hover:bg-emerald-950 hover:text-white"
                            >
                                {item.label}
                                {/* <NavLink 
                                    to={item.to}
                                    className=""
                                    >
                                    {item.label}
                                </NavLink> */}
                            </Button>
                        </li>)}
                    </ul>
                </nav>
            )
        }
    }

export default function TopBar(){
    const [searchField, setSearchField] = useState("policy_no")
    const [searchValue, setSearchValue] = useState("")
    const [search, setSearch] = useState(false)

    return(
        <div className="bg-emerald-800 py-4 px-4 flex flex-row justify-between w-full">
            <ButtonGroup className="flex items-stretch">
                <Select 
                    items={SEARCHFIELDITEMS} 
                    value={searchField}
                    onValueChange={setSearchField}
                    >
                    <SelectTrigger className="w-[140px] max-w-48 bg-emerald-200">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                        <SelectLabel>Search Fields</SelectLabel>
                        {SEARCHFIELDITEMS.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                            {item.label}
                            </SelectItem>
                        ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Input
                    id="search"
                    name="search"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    required
                    className="w-[300px] border-emerald-200 focus-visible:border-emerald-200 text-emerald-200"
                />
                <Button
                    className="w-[80px] bg-emerald-200 text-emerald-950 rounded-md hover:bg-emerald-950 border-emerald-200 hover:text-white"
                    onClick={()=>setSearch(!search)}
                >
                    {search?"Searching...":"Search"}
                </Button>        
            </ButtonGroup> 
            <TopBarButton/>
        </div>
    )
}