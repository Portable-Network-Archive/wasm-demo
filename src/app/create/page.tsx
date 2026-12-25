import { pageMetadata } from "@/lib/siteMetadata";
import WebApplicationData from "@/components/WebApplicationData";
import CreateTool from "./CreateTool";
import styles from "./page.module.css";

export const metadata = pageMetadata("create");

export default function Page() {
  return (
    <main className={styles["main"]}>
      <WebApplicationData page="create" />
      <h1 className={styles["h1"]}>Create PNA Archive</h1>
      <p>
        Compress files into a .pna archive with optional password encryption.
        Your files stay in your browser.
      </p>
      <p className={styles["steps"]}>
        1. Drop files &rarr; 2. Click Create &rarr; 3. Download
      </p>
      <CreateTool />
    </main>
  );
}
