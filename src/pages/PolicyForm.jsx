import { FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";

[, 'type of vehicle', 'segment']
const VEHICLE_TYPES = [
    {label:'Two Wheeler', value:'two_wheeler', default:true},
    {label:'Car', value:'car', default:false},
    {label:"commercial", value:'commercial', default:false}
]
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
        policy_type:"",
        od_start_date:"",
        tp_start_date:"",
        premium:"",
        idv:"",
        notes:""
    })
    const inputStyle = "bg-emerald-300 w-[250px] border-emerald-600"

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
        <div className="h-full w-full flex flex-col items-center justify-start">
            
            <form 
                className="w-full flex flex-col p-2">
                <section
                    // className="bg-emerald-300 p-4 rounded-xl flex justify-center"
                    className="bg-emerald-300 p-4 rounded-xl grid grid-cols-4 gap-4"
                >
                    <FieldGroup 
                    className="gap-2">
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
                    </FieldGroup>
                    <FieldGroup 
                    className="gap-2">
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
                    </FieldGroup>
                    <FieldGroup 
                    className="gap-2">
                        <FieldLabel 
                        className="text-emerald-950">
                            Email
                        </FieldLabel>
                        <Input
                            id="email"
                            name="E-Mail"
                            type="text"
                            placeholder="john@domin.com"
                            value={policyFields.email}
                            onChange={onFieldChange}
                            className={inputStyle}
                        />
                    </FieldGroup>
                    <FieldGroup 
                    className="gap-2">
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
                    </FieldGroup>
                    <FieldGroup 
                    className="gap-2 w-[550px]">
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
                            <SelectTrigger className="w-[250px] max-w-48 bg-emerald-200">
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
                    </FieldGroup>
                    <FieldGroup 
                    className="gap-2">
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
                    </FieldGroup>
                </section>
            </form>
        </div>
    )
}