import { pageMetadata } from "@/lib/siteMetadata";
import CreateTool from "./CreateTool";

export const metadata = pageMetadata("create");

export default function Page() {
  return <CreateTool />;
}
