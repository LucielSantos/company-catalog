import { redirect } from "next/navigation";

const redirectRoute = "/";

export default function NotFound() {
  redirect(redirectRoute);
}
