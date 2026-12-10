import Spinner from "@/components/Loading";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/lib/supabaseClient";
import { SortAsc } from "lucide-react";
import { useEffect, useState } from "react";

export default function Policies() {
    const [policies, setPolicies] = useState();
    useEffect(()=>{
        const fetchData = async() =>{
            try{
                // const {data, error} = await supabase
                //                         .from("policies")
                //                         .select(
                //                             "insured_name, phone, reg_no, policy_no, insurer, policy_type, due_date, due_cover, days_left: status"
                //                         )
                //                         .order("due_date", {ascending:true})
                //                         .eq("status","active")
                const {data, error} = await supabase
                                        .from("v_policy_list")
                                        .select("*")
                                        .eq("status", "active")
                                        .order("due_date");
                if (error) throw error
                setPolicies(data)
            }catch(error){
                console.log(error)
            }
        }
        fetchData()
    },[])
    if (!policies) return <Spinner/> 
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
                            <TableHead>Due Over</TableHead>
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
                                <TableCell className="w-[90px]">{item.policy_type}</TableCell>
                                <TableCell className="w-[90px]">{item.due_date}</TableCell>
                                <TableCell className="w-[90px]">{item.due_cover}</TableCell>
                                <TableCell className="w-[90px]">{item.days_left}</TableCell>
                                <TableCell className="w-[90px]">{item.status}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </section>
        </div>
    );
}