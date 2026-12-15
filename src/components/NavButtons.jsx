import { useLocation, NavLink } from "react-router-dom"
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useEffect, useState } from "react";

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

// Tab Selector
import { DEFAULT_PRESET, FOLLOW_UP_PRESETS, getPreset } from "@/config/followUpPresets";
import { useSearchParams } from "react-router-dom";
export const FollowUpTabsSelector = () =>{
    const [searchParams, setSearchParams] = useSearchParams();
    const presetKey = searchParams.get("preset") ?? DEFAULT_PRESET;
    const preset = getPreset(presetKey) ?? getPreset(DEFAULT_PRESET);
    
    const [selectedTab, setSelectedTab] = useState(DEFAULT_PRESET)
    useEffect(()=>{
        setSearchParams({preset : selectedTab})
    },[selectedTab])

    return(
        <Select 
            id = "selectedTab"
            items={FOLLOW_UP_PRESETS}
            value={selectedTab}
            onValueChange={(value)=>setSelectedTab(value)}
            className="w-[300px]">
            <SelectTrigger className="w-[250px]  bg-emerald-200">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                {FOLLOW_UP_PRESETS.map((item) => (
                    <SelectItem key={item.key} value={item.label}>
                    {item.label}
                    </SelectItem>
                ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}

const PAGE_LINKS ={
            policies:[
                {id:"add-policy",Component:<AddPolicy/>}
            ],
            "follow-ups":[
                {id:"followUp-Tab-Selector", Component:<FollowUpTabsSelector/>}
            ]
        }
export const TopBarButton = () => {
        const location = useLocation()
        const path = location.pathname.split("/")[1]
        if(path in PAGE_LINKS){
            return(
                <nav className="h-full mr-32">
                    <ul className="flex h-full gap-x-[8px]">
                        {PAGE_LINKS[path].map((item) =><li key={item.id}>{item.Component}</li>)}
                    </ul>
                </nav>
            )
        }
        return null
    }