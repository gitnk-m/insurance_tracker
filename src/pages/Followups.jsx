import Spinner from "@/components/Loading";
import { DEFAULT_PRESET, getPreset } from "@/config/followUpPresets";
import { supabase } from "@/lib/supabaseClient";
import { format, startOfDay, parseISO } from "date-fns";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { optionLabel, POLICY_STATUSES, POLICY_TYPES } from "@/config/policyFields";
import { FollowUpLogPop } from "@/components/pop";

const toDb = (d) => format(d, 'yyyy-MM-dd');

export default function FollowUps() {
    const [searchParams] = useSearchParams();
    const preset = getPreset(searchParams.get('preset')) ?? getPreset(DEFAULT_PRESET);

    const [policies, setPolicies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let ignore = false;

        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const today = startOfDay(new Date());          // midnight, local (IST)
                const { from, to } = preset.range(today);

                let query = supabase
                .from('v_policy_list')
                .select('*')
                .eq('status', 'active')
                .lte('due_date', toDb(to))
                .order('due_date');

                if (from) query = query.gte('due_date', toDb(from));   // Overdue has no lower limit
                const { data, error } = await query;
                if (error) throw error;
                if (!ignore) setPolicies(data);
            } catch (err) {
                if (!ignore) setError(err);
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        fetchData();
        return () => { ignore = true; };
        
    }, [preset.key]);   // re-fetch whenever the tab changes

    if(loading) return <Spinner/>
    if (error) return <p className="w-full h-full flex items-center justify-center">Something went wrong. Try again after sometime.</p>
    if (!policies.length) {
            return(
            <div className="w-full h-full flex flex-col items-center justify-start">
                {/* Page Title */}
                <section
                className="w-full p-4 my-4">
                    <h2
                    className="text-3xl text-emerald-900">
                        Follow-Up <span className="text-2xl">-- {preset.label}</span>
                    </h2>
                </section>
                <section
                className="w-full h-full p-4 flex items-center justify-center">
                    <p>No Policies To Followup. Change The Filter </p>
                </section>
            </div>
        )}
    return (
        <div className="h-full flex flex-col items-center justify-start">
            {/* Page Title */}
            <section
            className="w-full p-4 my-4">
                <h2
                className="text-3xl text-emerald-900">
                    Follow-Up <span className="text-2xl">-- {preset.label}</span>
                </h2>
            </section>
            <section
            className="w-full p-4 my-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Insured Name</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead>Reg No.</TableHead>
                            <TableHead>Insurer</TableHead>
                            <TableHead>Policy Type</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead>Due Cover</TableHead>
                            <TableHead>Days Left</TableHead>
                            <TableHead>Last Status</TableHead>
                            <TableHead>Next Follow-up</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {policies.map((item)=>(
                            <TableRow key={item.id}>
                                <TableCell className="w-[150px]">{item.insured_name}</TableCell>
                                <TableCell className="w-[100px]">{item.phone}</TableCell>
                                <TableCell className="w-[90px]">{item.reg_no}</TableCell>
                                <TableCell className="w-[90px]">{item.insurer}</TableCell>
                                <TableCell className="w-[90px]">{optionLabel(POLICY_TYPES,item.policy_type)}</TableCell>
                                <TableCell className="w-[90px]">{format(parseISO(item.due_date), 'dd/MM/yyyy')}</TableCell>
                                <TableCell className="w-[90px]">{item.due_cover}</TableCell>
                                <TableCell className={`w-[90px] ${item.days_left<0?"text-red-500 font-semibold":item.days_left===0?"text-amber-500 font-semibold":"font-semibold"}`}>{item.days_left}</TableCell>
                                <TableCell className="w-[90px]">{<FollowUpLogPop status={item.last_status_label ?? 'Not contacted'}/>}</TableCell>
                                <TableCell className="w-[90px]">{item.next_follow_up_date?format(parseISO(item.next_follow_up_date), 'dd/MM/yyyy'):"Not yet Contacted"}</TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </section>
        </div>
    );
}