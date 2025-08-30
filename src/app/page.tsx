import CONSTANTS from "@/lib/constants";
import { redirect } from "next/navigation";

export default function Home() {
  redirect(CONSTANTS.ROUTES.LOGIN);
}
