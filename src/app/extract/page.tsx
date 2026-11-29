import { pageMetadata } from "@/lib/siteMetadata";
import WebApplicationData from "@/components/WebApplicationData";
import ExtractTool from "./ExtractTool";
import styles from "./page.module.css";

export const metadata = pageMetadata("extract");

export default function Page() {
  return (
    <main className={styles["main"]}>
      <WebApplicationData page="extract" />
      <h1 className={styles["h1"]}>Extract PNA Archive</h1>
      <p>
        Open and extract .pna files, including password-protected archives. Your
        files stay in your browser.
      </p>
      <p className={styles["steps"]}>
        1. Drop .pna file &rarr; 2. Click Extract &rarr; 3. Download entries
      </p>
      <ExtractTool />
    </main>
  );
}
