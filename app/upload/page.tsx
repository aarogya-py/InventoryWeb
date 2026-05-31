"use client";
import { useState } from "react";
import UploadNav from "../components/uploadNav";
import Notes_doc from "./notes_doc";
import UploadBrands from "./uploadbrands";
import UploadAffilates from "./uploadalttifates";
import UploadAccounts from "./uploadaccount";


type PageType = "notes_doc" | "brands" | "affilates" | "accounts";

export default function Upload() {
  const [page, setPage] = useState<PageType>("notes_doc");

  const Pages: Record<PageType, React.ReactNode> = {
    notes_doc: <Notes_doc />,
    brands: <UploadBrands/>,
    affilates: <UploadAffilates />,
    accounts: <UploadAccounts />,
  };

  return (
    <div className=" h-screen w-full text-gray-300">
    <div className="flex justify-center">
      <UploadNav setPage={setPage} />
    </div>

      <div>
        {Pages[page] ?? <div>Page not found</div>}
      </div>
      </div>
  );
}