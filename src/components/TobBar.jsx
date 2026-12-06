import { useState } from "react"
import { ButtonGroup } from "@/components/ui/button-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NavLink, useLocation } from "react-router-dom";

export default function TopBar(){
    const location = useLocation()
    const searchfield = [
        {label:"Insured Name", value:"insured_name", defaultValue:false},
        {label:"Phone", value:"phone", defaultValue:false},
        {label:"Reg No.", value:"reg_no", defaultValue:false},
        {label:"Policy No.", value:"policy_no", defaultValue:true},
    ]
    const [searchField, setSearchField] = useState("policy_no")
    const [searchValue, setSearchValue] = useState("")
    const [search, setSearch] = useState(false)

    const TopBarButton = () => {
        const path = location.pathname.split("/")[1]
        const pageLinks ={
            policies:[{
                to:"/policies/form",
                label:"Add Policy"
            }]
        }


        if (path==="policies"){
            return(
                <nav className="h-full mr-32">
                    <ul className="flex h-full gap-x-[8px">
                        {pageLinks[path].map(item => <li key={item.to}>
                            <Button
                                className="w-30 bg-emerald-200 text-emerald-950 hover:bg-emerald-950 hover:text-white"
                            >
                                <NavLink 
                                    to={item.to}
                                    className=""
                                    >
                                    {item.label}
                                </NavLink>
                            </Button>
                        </li>)}
                    </ul>
                </nav>
            )
        }
    }
    // topBarButton()
    return(
        <div className="bg-emerald-800 py-4 px-4 flex flex-row justify-between w-full">
            <ButtonGroup className="flex item-stretch">
                <Select 
                    items={searchfield} 
                    value={searchField}
                    onValueChange={setSearchField}
                    >
                    <SelectTrigger className="w-[140px] max-w-48 bg-emerald-200">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                        <SelectLabel>Search Fields</SelectLabel>
                        {searchfield.map((item) => (
                            <SelectItem key={item.value} value={item.value} defaultValue={item.defaultValue}>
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
                    className="w-[80px] bg-emerald-200 text-emerald rounded-md hover:bg-emerald-950 border-emerald-200 hover:text-white"
                    onClick={()=>setSearch(!search)}
                >
                    {search?"Searching...":"Search"}
                </Button>        
            </ButtonGroup> 
            <TopBarButton/>
        </div>
    )
}