"use client";
import { useState } from "react";
import Nav from "../components/nav";
import UploadNav from "../components/uploadNav";
import Sidebar from "../components/sidebar";

export default function UploadLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return(
<div className="flex">
    <div>
        <Sidebar/>
        </div>
    <div className="w-full">
{children}
    </div>
</div>

    );
}