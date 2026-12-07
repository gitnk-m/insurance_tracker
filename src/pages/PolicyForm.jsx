import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VEHICLE_TYPES } from "@/assets/policyFields";
import { POLICY_TYPES } from "@/assets/policyFields";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function PolicyForm(){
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
        od_start_date:"",
        tp_start_date:"",
        premium:"",
        idv:"",
        notes:""
    })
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
        console.log(name, value)
        setPolicyFields((prev)=>({
            ...prev,
            [name]:value,
        }));
    }

    const formSubmit = (e) =>{
        e.preventDefault();

    }
    return(
        <div className="h-full w-full flex flex-col items-center justify-start px-2">
            
            <form 
                // className="w-full flex flex-col p-2 gap-2">
                className="w-full"
                onSubmit={formSubmit}>
                <section
                className="w-full row p-4 my-4">
                    <h2
                    className="text-3xl text-emerald-900">
                        Add Insurance Details
                    </h2>
                </section>
                <section 
                className="w-full flex flex-row p-2 gap-2">
                    <FieldGroup 
                        // className="bg-emerald-300 p-4 rounded-xl grid grid-cols-4 gap-4">
                        className="bg-emerald-300 p-4 rounded-xl grid grid-cols-2 gap-4">
                        <Field 
                            className={inputStyleContainer} >
                            <FieldLabel 
                            className="text-emerald-950">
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
                        </Field>
                        <Field
                        className={inputStyleContainer} 
                        >
                            <FieldLabel 
                            className="text-emerald-950">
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
                        </Field>
                        <Field 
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
                        </Field>
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Registration Number
                            </FieldLabel>
                            <Input
                                id="reg_no"
                                name="reg_no"
                                type="text"
                                placeholder="TN97N0011"
                                value={policyFields.reg_no}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field>
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Vehicle Type
                            </FieldLabel>
                            <Select 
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
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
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
                    </FieldGroup>
                    <FieldGroup 
                        className="bg-emerald-300 p-4 rounded-xl grid grid-cols-2 gap-4">
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Policy Number
                            </FieldLabel>
                            <Input
                                id="policy_no"
                                name="policy_no"
                                type="text"
                                placeholder="XXXXXX"
                                value={policyFields.policy_no}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field>
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Insurer Name
                            </FieldLabel>
                            <Input
                                id="insurer"
                                name="insurer"
                                type="text"
                                placeholder="United"
                                value={policyFields.insurer}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field>
                        <Field 
                        className={inputStyleContainer}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Policy Type
                            </FieldLabel>
                            <Select 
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
                        {/* <Field 
                        className={inputStyle}>
                            <FieldLabel 
                            className="text-emerald-950">
                                Insurer Name
                            </FieldLabel>
                            <Input
                                id="insurer"
                                name="insurer"
                                type="text"
                                placeholder="United"
                                value={policyFields.insurer}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field> */}
                        <Field
                        className={inputStyleContainer}>
                            <FieldLabel htmlFor="date-picker-simple">Own Damage Start Date</FieldLabel>
                            <Popover>
                                <PopoverTrigger 
                                    disabled = {policyFields.policy_type === "third_party"}
                                    render={
                                        <Button 
                                        variant="outline" 
                                        id="date-picker-simple" 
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
                                        selected={policyFields.od_start_date}
                                        onSelect={(value)=>onSelectChange("od_start_date", value)}
                                        defaultMonth={policyFields.od_start_date}
                                    />
                                </PopoverContent>
                            </Popover>
                        </Field>
                        <Field
                        className={inputStyleContainer}>
                            <FieldLabel htmlFor="date-picker-simple">Third Party Start Date</FieldLabel>
                            <Popover>
                                <PopoverTrigger 
                                    disabled = {policyFields.policy_type === "own_damage"}
                                    render={
                                        <Button 
                                        variant="outline" 
                                        id="date-picker-simple" 
                                        className="justify-start font-normal bg-emerald-200 hover:bg-emerald-200"
                                        disabled = {policyFields.policy_type === "own_damage"}>
                                            {policyFields.od_start_date ? 
                                            format(policyFields.od_start_date, "PPP") 
                                            : 
                                            <span>Pick a date</span>}
                                        </Button>} />
                                <PopoverContent 
                                    className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={policyFields.od_start_date}
                                        onSelect={(value)=>onSelectChange("od_start_date", value)}
                                        defaultMonth={policyFields.od_start_date}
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
                                placeholder="1234"
                                value={policyFields.premium}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field>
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
                                placeholder="12345"
                                value={policyFields.idv}
                                onChange={onFieldChange}
                                className={inputStyle}
                            />
                        </Field>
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
                    className="w-30 bg-emerald-700 text-emerald-100 hover:bg-emerald-500 hover:text-emerald-950">
                        Submit
                    </Button>
                </section>
            </form>
        </div>
    )
}