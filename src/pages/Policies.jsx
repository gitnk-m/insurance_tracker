import Spinner from "@/components/Loading";
import { AddPolicy } from "@/components/NavButtons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { optionLabel, POLICY_STATUSES, POLICY_TYPES } from "@/config/policyFields";
import { supabase } from "@/lib/supabaseClient";
import { format, parseISO,  } from "date-fns";
import { useEffect, useState } from "react";

export default function Policies() {
    const [policies, setPolicies] = useState();
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    useEffect(()=>{
        const fetchData = async() =>{
            try{
                const {data, error} = await supabase
                                        .from("v_policy_list")
                                        .select("*")
                                        .eq("status", "active")
                                        .order("due_date");
                if (error) throw error
                setPolicies(data)
            }catch(error){
                setError(error)
            }finally{
                setLoading(false)
            }
        }
        fetchData()
    },[])
    if (loading) return <Spinner/> 
    if (!policies.length) {
        return(
        <div className="w-full h-full flex flex-col items-center justify-center">
            <p>No Policies Yet</p>
            <AddPolicy/>
        </div>
    )}
    if (error) return <p className="w-full h-full flex items-center justify-center">Something went wrong. Try again after sometime.</p>

    return (
        <div className="h-full flex flex-col items-center justify-start">
{/* Page Title */}
            <section
            className="w-full p-4 my-4">
                <h2
                className="text-3xl text-emerald-900">
                    Policies
                </h2>
            </section>
            <section
            className="w-full p-4 my-4">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Insured Name</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead>Reg No.</TableHead>
                            <TableHead>Policy No.</TableHead>
                            <TableHead>Insurer</TableHead>
                            <TableHead>Policy Type</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead>Due Cover</TableHead>
                            <TableHead>Days Left</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {policies.map((item)=>(
                            <TableRow key={item.id}>
                                <TableCell className="w-[150px]">{item.insured_name}</TableCell>
                                <TableCell className="w-[100px]">{item.phone}</TableCell>
                                <TableCell className="w-[90px]">{item.reg_no}</TableCell>
                                <TableCell className="w-[140px]">{item.policy_no}</TableCell>
                                <TableCell className="w-[90px]">{item.insurer}</TableCell>
                                <TableCell className="w-[90px]">{optionLabel(POLICY_TYPES,item.policy_type)}</TableCell>
                                {/* <TableCell className="w-[90px]">{item.due_date}</TableCell> */}
                                <TableCell className="w-[90px]">{format(parseISO(item.due_date), 'dd/MM/yyyy')}</TableCell>
                                <TableCell className="w-[90px]">{item.due_cover}</TableCell>
                                <TableCell className={`w-[90px] ${item.days_left<=0?"text-red-500 font-semibold":"font-semibold"}`}>{item.days_left}</TableCell>
                                <TableCell className="w-[90px]">{optionLabel(POLICY_STATUSES, item.status)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </section>
        </div>
    );
}