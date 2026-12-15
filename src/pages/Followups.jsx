import { DEFAULT_PRESET, getPreset } from "@/config/followUpPresets";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";


export default function FollowUps() {
    return (
        <div className="h-full flex flex-col items-center justify-start">
            {/* Page Title */}
            <section
            className="w-full p-4 my-4">
                <h2
                className="text-3xl text-emerald-900">
                    Follow-Up
                </h2>
            </section>
        </div>
    );
}