import { Dispatch, SetStateAction } from "react";
import Button1 from "../ui/button1";

type PageType = "notes_doc" | "brands" | "affilates" | "accounts";

type Props = {
  setPage: Dispatch<SetStateAction<PageType>>;
};
export default function UploadNav({ setPage }: Props) {
    return (
      <div className="flex justify-center">
        <Button1 text="Notes" onClick={() => setPage("notes_doc")} />
        <Button1 text="Brands" onClick={() => setPage("brands")} />
        <Button1 text="Affilates" onClick={() => setPage("affilates")} />
        <Button1 text="Accounts" onClick={() => setPage("accounts")} />
        </div>
    );
  }