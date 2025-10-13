import { redirect } from "next/navigation";

const redirectRoute = "/login";

export default function NotFound() {
  redirect(redirectRoute);
}
