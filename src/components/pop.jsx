import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectLabel
} from "@/components/ui/select"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { supabase } from "@/lib/supabaseClient"
import { useEffect, useState } from "react"
import Spinner from "./Loading"
import Policies from "@/pages/Policies"



export function FollowUpLogPop({status}) {
    const [statusList, setStatusList] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const [selectedStatus, setSelectedStatus] = useState(status)
    const [review, setReview] = useState("")
    const [next_followup_date, setNext_followup_date] = useState("")
    useEffect(()=>{
        const fetchData = async() =>{
            try{
                const {data, error} = await supabase
                                        .from("follow_up_statuses")
                                        .select("code,label")
                                        .order("sort_order")
                if (error) throw error
                setStatusList(data)
                console.log(data)
            }catch(error){
                setError(error)
            }finally{
                setLoading(false)
            }
        } 
        fetchData()
    },[])

    if (loading) return <Spinner/>
    if (!Policies.length && error) {
        return(
            <Dialog>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Problem loading Follow-up List</DialogTitle>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose render={<Button variant="outline">Cancel</Button>} />
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        )
    }

    const handleSubmit = async(e) =>{
        e.preventDefault();
        console.log({
            "Selected Status":selectedStatus,
            "Review":review?review:"No Review",
            "Date":next_followup_date
        })


    }
    return (
        <Dialog>
            <form onSubmit={handleSubmit}>
                <DialogTrigger render={<Button variant="outline">{status}</Button>} />
                <DialogContent className="sm:max-w-sm bg-emerald-700">
                    <DialogHeader>
                        <DialogTitle className={"text-emerald-100"}>Follow-up Log</DialogTitle>
                    </DialogHeader>
                    <FieldGroup>
                    <Field>
                        <Select 
                            id="statusList"
                            items={statusList} 
                            value={selectedStatus}
                            onValueChange={(value)=>setSelectedStatus(value)}
                            >
                            <SelectTrigger className="w-[250px]  bg-emerald-200">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent className={"bg-emerald-200 text-emerald-900"}>
                                <SelectGroup>
                                <SelectLabel>Status</SelectLabel>
                                {statusList.map((item) => (
                                    <SelectItem key={item.code} value={item.code} >
                                    {item.label}
                                    </SelectItem>
                                ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field>
                        <Label 
                            htmlFor="follow-up-review"
                            className={"text-emerald-100"}>Review</Label>
                        <Input 
                            id="username-1" 
                            name="username" 
                            placeholder="Reivew of customer" 
                            value={review}
                            onChange={(e)=>setReview(e.target.value)}
                            className={"bg-emerald-200 text-emerald-900"}/>
                    </Field>
                    <Field>
                        <Label 
                            htmlFor="next-followup-date"
                            className={"text-emerald-100"}
                        >Next Follow-up Date</Label>
                        <Input 
                            id="username-1" 
                            name="username" 
                            type="date" 
                            value = {next_followup_date}
                            onChange = {(e)=>setNext_followup_date(e.target.value)}
                            className={"bg-emerald-200 text-emerald-900"}
                            required/>
                    </Field>
                    </FieldGroup>
                    <DialogFooter className={"bg-emerald-700"}>
                    <DialogClose 
                        render={<Button variant="outline">Cancel</Button>} />
                        <Button type="submit">Save changes</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
