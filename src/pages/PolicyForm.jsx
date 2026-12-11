import { supabase } from "@/lib/supabaseClient";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VEHICLE_TYPES } from "@/config/policyFields";
import { POLICY_TYPES } from "@/config/policyFields";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { buildPayload } from "@/config/buildPayload";
import { validate } from "@/config/validate";
import { useNavigate } from "react-router-dom";

export default function PolicyForm(){
    const navigate = useNavigate()
    const [policyFields, setPolicyFields] = useState({
        insured_name:"",
        phone:"",
        email:"",
        reg_no:"",
        vehicle_type:"two_wheeler",
        make_model:"",
        policy_no:"",
        insurer:"",
        policy_type:"comprehensive",
        od_start_date:null,
        tp_start_date:null,
        od_expiry_date:null,
        tp_expiry_date:null,
        premium:"",
        idv:"",
        notes:""
    })
    const [errors, setErrors] = useState("");
    const [saving, setSaving] = useState(false);

    const inputStyle = "bg-emerald-200 w-[280px] border-emerald-600"
    const inputStyleContainer = "bg-emerald-300 w-[280px] border-emerald-600"

    const onFieldChange = (e) =>{
        const {name, value} = e.target;
        setPolicyFields((prev)=>({
            ...prev,
            [name]:value,
        }));
    }

    const onSelectChange = (name, value) =>{
        setPolicyFields((prev)=>({
            ...prev,
            [name]:value,
        }));
    }

    const formSubmit = async(e) =>{
        e.preventDefault();
        setSaving(true)
        const payload = buildPayload(policyFields);
        const errs = validate(payload);
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;
        try {
            const { error } = await supabase.from('policies').insert(payload);
            if (error) {
                if (error.code === '23505') setErrors({ policy_no: 'This policy number already exists' });
                else setErrors({ form: error.message });
                return; 
            }
            navigate('/policies');
        } finally {
            setSaving(false);
        }
    }

    useEffect(()=>{
        setPolicyFields((prev)=>({
            ...prev,
            od_start_date:null,
            od_expiry_date:null,
            tp_start_date:null,
            tp_expiry_date:null
        }))
    },[
        policyFields.policy_type
    ])

    useEffect(()=>{
        console.log(errors)
    },[errors])

    return(
        <div className="h-full w-full flex flex-col items-center justify-start px-2">      
            <form 
                // className="w-full flex flex-col p-2 gap-2">
                className="w-full"
                onSubmit={formSubmit}>
{/* Page Title */}
                <section
                className="w-full row p-4 my-4">
                    <h2
                    className="text-3xl text-emerald-900">
                        Add Insurance Details
                    </h2>
                </section>
{/* Section Forms */}
                <section 
                className="w-full flex flex-col p-2 gap-2">
{/* Personal */}
                    <FieldGroup 
                        className="bg-emerald-300 p-4 rounded-xl grid grid-cols-4 gap-4">
{/* Name */}
                        <Field 
                            className={inputStyleContainer} >
                            <FieldLabel 
                            className="text-emerald-950"
                            htmlFor="insured_name">
                                Insured Name*
                            </FieldLabel>
                            <Input
                                id="insured_name"
                                name="insured_name"
                                type="text"
                                placeholder="John Doe"
                                value={policyFields.insured_name}
                                onChange={onFieldChange}
                                required
                                className={inputStyle}
                            />
                            {errors.insured_name && <p className="text-sm text-red-600">{errors.insured_name}</p>}
                        </Field>
{/* Phone Number */}
                        <Field
                        className={inputStyleContainer} 
                        >
                            <FieldLabel 
                            className="text-emerald-950"
                            htmlFor="phone">
                                Phone Number*
                            </FieldLabel>
                            <Input
                                id="phone"
                                name="phone"
                                type="text"
                                placeholder="9876543210"
                                value={policyFields.phone}
                                onChange={onFieldChange}
                                required
                                className={inputStyle}
                            />
                            {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
                        </Field>
{/* Email */}
                        {/* <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Email
                            </FieldLabel>
                            <Input
                                id="email"
                                name="email"
                                type="text"
                                placeholder="john@domin.com"
                                value={policyFields.email}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field> */}
{/* Registration Number */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950"
                            htmlFor='reg_no'>
                                Registration Number*
                            </FieldLabel>
                            <Input
                                id="reg_no"
                                name="reg_no"
                                type="text"
                                placeholder="TN97N0011"
                                value={policyFields.reg_no}
                                onChange={onFieldChange}
                                className={inputStyle}
                                required
                            />
                            {errors.reg_no && <p className="text-sm text-red-600">{errors.reg_no}</p>}
                        </Field>
{/* Vehicle Type */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950"
                            htmlFor="vehicle_type">
                                Vehicle Type
                            </FieldLabel>
                            <Select 
                                id="vehicle_type"
                                items={VEHICLE_TYPES} 
                                value={policyFields.vehicle_type}
                                onValueChange={(value)=>onSelectChange("vehicle_type", value)}
                                className="w-[300px]"
                                >
                                <SelectTrigger className="w-[250px]  bg-emerald-200">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                    <SelectLabel>Type of Vehicle</SelectLabel>
                                    {VEHICLE_TYPES.map((item) => (
                                        <SelectItem key={item.value} value={item.value} >
                                        {item.label}
                                        </SelectItem>
                                    ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
{/* Make and Model */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950"
                            htmlFor="make_model">
                                Make and Model
                            </FieldLabel>
                            <Input
                                id="make_model"
                                name="make_model"
                                type="text"
                                placeholder="Yamaha FZS Hybrid"
                                value={policyFields.make_model}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field>
{/* Policy Number */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950"
                            htmlFor="policy_no">
                                Policy Number*
                            </FieldLabel>
                            <Input
                                id="policy_no"
                                name="policy_no"
                                type="text"
                                placeholder="XXXXXX"
                                value={policyFields.policy_no}
                                onChange={onFieldChange}
                                className={inputStyle}
                                required
                            />
                        </Field>
{/* Insurer Name */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950"
                            htmlFor="insurer">
                                Insurer Name*
                            </FieldLabel>
                            <Input
                                id="insurer"
                                name="insurer"
                                type="text"
                                placeholder="United"
                                value={policyFields.insurer}
                                onChange={onFieldChange}
                                className={inputStyle}
                                required
                            />
                        </Field>
{/* Policy Type */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950"
                            htmlFor="policy_type">
                                Policy Type
                            </FieldLabel>
                            <Select 
                                id="policy_type"
                                items={POLICY_TYPES} 
                                value={policyFields.policy_type}
                                onValueChange={(value)=>onSelectChange("policy_type", value)}
                                className="w-[300px]"
                                >
                                <SelectTrigger className="w-[250px]  bg-emerald-200">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                    <SelectLabel>Type of Policy</SelectLabel>
                                    {POLICY_TYPES.map((item) => (
                                        <SelectItem key={item.value} value={item.value} >
                                        {item.label}
                                        </SelectItem>
                                    ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                    </FieldGroup>
{/* Dates */}
                    <FieldGroup 
                        className="bg-emerald-300 p-4 rounded-xl grid grid-cols-4 gap-4">                        
{/* OD Dates */}
                        <Field
                        className={inputStyleContainer}>
                            <FieldLabel htmlFor="date-picker-od_start_date">Own Damage Start Date</FieldLabel>
                            <Popover>
                                <PopoverTrigger 
                                    disabled = {policyFields.policy_type === "third_party"}
                                    render={
                                        <Button 
                                        variant="outline" 
                                        id="date-picker-od_start_date" 
                                        className="justify-start font-normal bg-emerald-200 hover:bg-emerald-200"
                                        disabled = {policyFields.policy_type === "third_party"}>
                                            {policyFields.od_start_date ? 
                                            format(policyFields.od_start_date, "PPP") 
                                            : 
                                            <span>Pick a date</span>}
                                        </Button>} />
                                <PopoverContent 
                                    className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        captionLayout="dropdown"
                                        startMonth={new Date(2015, 0)}
                                        endMonth={new Date(2035, 11)} 
                                        selected={policyFields.od_start_date}
                                        onSelect={(value)=>onSelectChange("od_start_date", value)}
                                        defaultMonth={policyFields.od_start_date}
                                    />
                                </PopoverContent>
                            </Popover>
                        </Field>
                        <Field
                        className={inputStyleContainer}>
                            <FieldLabel htmlFor="date-picker-od_expiry_date">Own Damage Expiry Date</FieldLabel>
                            <Popover>
                                <PopoverTrigger 
                                    disabled = {policyFields.policy_type === "third_party"}
                                    render={
                                        <Button 
                                        variant="outline" 
                                        id="date-picker-od_expiry_date" 
                                        className="justify-start font-normal bg-emerald-200 hover:bg-emerald-200"
                                        disabled = {policyFields.policy_type === "third_party"}>
                                            {policyFields.od_expiry_date ? 
                                            format(policyFields.od_expiry_date, "PPP") 
                                            : 
                                            <span>Pick a date</span>}
                                        </Button>} />
                                <PopoverContent 
                                    className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={policyFields.od_expiry_date}
                                        onSelect={(value)=>onSelectChange("od_expiry_date", value)}
                                        defaultMonth={policyFields.od_expiry_date}
                                    />
                                </PopoverContent>
                            </Popover>
                        </Field>
{/* TP Dates */}
                        <Field
                        className={inputStyleContainer}>
                            <FieldLabel htmlFor="date-picker-tp_start_date">Third Party Start Date</FieldLabel>
                            <Popover>
                                <PopoverTrigger 
                                    disabled = {policyFields.policy_type === "own_damage"}
                                    render={
                                        <Button 
                                        variant="outline" 
                                        id="date-picker-tp_start_date" 
                                        className="justify-start font-normal bg-emerald-200 hover:bg-emerald-200"
                                        disabled = {policyFields.policy_type === "own_damage"}>
                                            {policyFields.tp_start_date ? 
                                            format(policyFields.tp_start_date, "PPP") 
                                            : 
                                            <span>Pick a date</span>}
                                        </Button>} />
                                <PopoverContent 
                                    className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={policyFields.tp_start_date}
                                        onSelect={(value)=>onSelectChange("tp_start_date", value)}
                                        defaultMonth={policyFields.tp_start_date}
                                    />
                                </PopoverContent>
                            </Popover>
                        </Field>
                        <Field
                        className={inputStyleContainer}>
                            <FieldLabel htmlFor="date-picker-tp_expiry_date">Third Party Expiry Date</FieldLabel>
                            <Popover>
                                <PopoverTrigger 
                                    disabled = {policyFields.policy_type === "own_damage"}
                                    render={
                                        <Button 
                                        variant="outline" 
                                        id="date-picker-tp_expiry_date" 
                                        className="justify-start font-normal bg-emerald-200 hover:bg-emerald-200"
                                        disabled = {policyFields.policy_type === "own_damage"}>
                                            {policyFields.tp_expiry_date ? 
                                            format(policyFields.tp_expiry_date, "PPP") 
                                            : 
                                            <span>Pick a date</span>}
                                        </Button>} />
                                <PopoverContent 
                                    className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={policyFields.tp_expiry_date}
                                        onSelect={(value)=>onSelectChange("tp_expiry_date", value)}
                                        defaultMonth={policyFields.tp_expiry_date}
                                    />
                                </PopoverContent>
                            </Popover>
                        </Field>
                    </FieldGroup>
                </section>
                <section
                className="w-full px-2">
                    <FieldGroup 
                    // className="bg-emerald-300 p-4 rounded-xl grid grid-cols-4 gap-4">
                    className="bg-emerald-300 p-4 rounded-xl grid grid-cols-3 gap-4">
{/* Premium Amount */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Premium Amount
                            </FieldLabel>
                            <Input
                                id="premium"
                                name="premium"
                                type="text"
                                inputMode="decimal"
                                placeholder="1234"
                                value={policyFields.premium}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field>
{/* IDV */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                IDV
                            </FieldLabel>
                            <Input
                                id="idv"
                                name="idv"
                                type="text"
                                inputMode="decimal"
                                placeholder="12345"
                                value={policyFields.idv}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field>
{/* Notes */}
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Note
                            </FieldLabel>
                            <textarea
                                id="notes"
                                name="notes"
                                type="text"
                                placeholder="Notes if any..."
                                value={policyFields.notes}
                                onChange={onFieldChange}
                                className={`${inputStyle} rounded-md border p-2 text-sm`}
                            />
                        </Field>
                    </FieldGroup>
                </section>
                <section
                className="w-full p-2 flex justify-end mt-4">
                    <Button
                        type="submit"
                        className="w-30 bg-emerald-700 text-emerald-100 hover:bg-emerald-500 hover:text-emerald-950"
                        disabled={saving}
                    >
                        Submit
                    </Button>
                </section>
                <section
                className="w-full p-2 flex justify-end">
                    {/* {errors && <p className="text-sm text-red-600">Please fill all required fields</p>} */}
                    {Object.keys(errors).length > 0 && <p className="text-sm text-red-600">Please fill all required fields</p>}
                </section>
            </form>
        </div>
    )
}