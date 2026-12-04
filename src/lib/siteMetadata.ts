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
  // A URL object is resolved again against the route by Next.js.
  const url = new URL(path, siteUrl).href;
  const image = new URL("social-preview.png", siteUrl).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Portable Network Archive",
      title,
      description,
      url,
      images: [
        {
          url: image,
          width: 600,
          height: 315,
          alt: "PNA — Create and extract archives in your browser",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: image,
          alt: "PNA — Create and extract archives in your browser",
        },
      ],
    },
  };
}

export function publicPageUrls(): string[] {
  return Object.values(pages).map(({ path }) => new URL(path, siteUrl).href);
}

export function webApplication(page: "create" | "extract") {
  const { path, description } = pages[page];
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: page === "create" ? "PNA Archive Creator" : "PNA File Extractor",
    url: new URL(path, siteUrl).href,
    description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript and WebAssembly.",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "USD",
    },
  };
}
