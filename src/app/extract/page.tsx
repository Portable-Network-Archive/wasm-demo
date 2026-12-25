import { pageMetadata } from "@/lib/siteMetadata";
import ExtractTool from "./ExtractTool";

export const metadata = pageMetadata("extract");

export default function Page() {
  return <ExtractTool />;
}
