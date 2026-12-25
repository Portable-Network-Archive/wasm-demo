import type { Metadata } from "next";

export const siteUrl = new URL(
  "https://portable-network-archive.github.io/wasm-demo/",
);

const pages = {
  home: {
    path: "",
    title: "PNA File Format – Create & Extract Archives Online",
    description:
      "Discover Portable Network Archive (.pna). Create and extract compressed or encrypted archives directly in your browser without uploading files.",
  },
  create: {
    path: "create/",
    title: "Create PNA Files Online – PNA Archive Creator",
    description:
      "Compress files into a .pna archive with optional password encryption. No installation or file uploads required.",
  },
  extract: {
    path: "extract/",
    title: "Open & Extract PNA Files Online – PNA File Extractor",
    description:
      "Open and extract .pna files directly in your browser, including password-protected archives. No installation or file uploads required.",
  },
};

export function pageMetadata(page: keyof typeof pages): Metadata {
  const { path, title, description } = pages[page];
  return {
    title,
    description,
    // A URL object is resolved again against the route by Next.js.
    alternates: { canonical: new URL(path, siteUrl).href },
  };
}
