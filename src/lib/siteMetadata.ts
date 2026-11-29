import type { Metadata } from "next";

const pages = {
  home: {
    title: "PNA File Format – Create & Extract Archives Online",
    description:
      "Discover Portable Network Archive (.pna). Create and extract compressed or encrypted archives directly in your browser without uploading files.",
  },
  create: {
    title: "Create PNA Files Online – PNA Archive Creator",
    description:
      "Compress files into a .pna archive with optional password encryption. No installation or file uploads required.",
  },
  extract: {
    title: "Open & Extract PNA Files Online – PNA File Extractor",
    description:
      "Open and extract .pna files directly in your browser, including password-protected archives. No installation or file uploads required.",
  },
};

export function pageMetadata(page: keyof typeof pages): Metadata {
  return pages[page];
}
