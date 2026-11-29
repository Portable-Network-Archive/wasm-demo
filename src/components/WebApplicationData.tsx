import { webApplication } from "@/lib/siteMetadata";

export default function WebApplicationData({
  page,
}: {
  page: "create" | "extract";
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(webApplication(page)).replace(/</g, "\\u003c"),
      }}
    />
  );
}
