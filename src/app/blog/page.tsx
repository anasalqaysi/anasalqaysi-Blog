import { redirect } from "next/navigation";

// Articles section (/blog) is temporarily paused; keep files intact for future resumption.
export default function BlogPage() {
  redirect("/go");
}
