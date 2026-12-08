import { Loader2 } from "lucide-react";

export default function Spinner(){
    return(
        // <div className="w-screen h-screen bg-emerald-200 flex items-center justify-center flex-col">
        <div className="w-full h-full bg-emerald-200 flex items-center justify-center flex-col">
            <Loader2 className="animate-spin"/>
        </div>
    )
}