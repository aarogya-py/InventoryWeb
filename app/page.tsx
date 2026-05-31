"use client";
import Sidebar from "./components/sidebar";
import Header from "./components/header";
import Nav from "./components/nav";
import Stat from "./components/status";
import Table from "./components/table";
import Elements from "./components/elements";
import UploadNav from "./components/uploadNav";
import { Calculator, Handshake, LucideBlocks, ScaleIcon } from "lucide-react";

export default function Home() {
  return (
    <main className=" bg-gradient-to-r from-gray-700 to-gray-1200">
     <div className=" flex width-full h-screen">
      <div className="w-1/6">
        <Sidebar />
      </div>
      <div className="w-full">
        <div className="w-full ">
       <Header />
        </div>
        <div>
          <Nav />
        </div>
        <div className="fleX grid grid-cols-4 m-4">
          <Stat
            text="Total Affiliates"
            icon={<span><Handshake/></span>}
            value="100"
            rate="0%"
            month="0"
            variant="first"
            />
             <Stat
            text="Total Brands"
            icon={<span><LucideBlocks/></span>}
            value="100"
            rate="0%"
            month="0"
            variant="second"
            /> <Stat
            text="Profit"
            icon={<span><Calculator/></span>}
            value="100"
            rate="0%"
            month="0"
            variant="third"
            /> <Stat
            text="Average Sale"
            icon={<span><ScaleIcon/></span>}
            value="100"
            rate="0%"
            month="0"
            variant="fourth"
            />
        </div>
        <div className="grid grid-cols-3 gap-4 m-4">
        <Elements
          text="Total Affiliates"
          heading="Affiliates"
          status="Active"
          variant="primary"
          disabled={false}
          />
          <Elements
          text="Total Affiliates"
          heading="Affiliates"
          status="Active"
          variant="primary"
          disabled={false}
          />

          <Elements
          text="Total Affiliates"
          heading="Affiliates"
          status="Active"
          variant="primary"
          disabled={false}
          />
        </div>
        <div className="m-4 gap-4">
          <Table 
          companyName="Tesla"
          manager="Mark"
          email="mark@tesla"
          payment="Pending"
          sales="1000"
          />
        </div>
      </div>
     </div>
    </main>

  );
}