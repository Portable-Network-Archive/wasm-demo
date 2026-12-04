import { test, expect } from "@playwright/test";

test.use({ javaScriptEnabled: false });

const pages = [
  {
    path: "/",
    title: "PNA File Format – Create & Extract Archives Online",
    description:
      "Discover Portable Network Archive (.pna). Create and extract compressed or encrypted archives directly in your browser without uploading files.",
  },
  {
    path: "/create/",
    title: "Create PNA Files Online – PNA Archive Creator",
    description:
      "Compress files into a .pna archive with optional password encryption. No installation or file uploads required.",
  },
  {
    path: "/extract/",
    title: "Open & Extract PNA Files Online – PNA File Extractor",
    description:
      "Open and extract .pna files directly in your browser, including password-protected archives. No installation or file uploads required.",
  },
];

for (const { path, title, description } of pages) {
  test(`static metadata for ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://portable-network-archive.github.io/wasm-demo${path}`,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      title,
    );
    const ogDescription = page.locator('meta[property="og:description"]');
    await expect(ogDescription).toHaveAttribute("content", description);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      `https://portable-network-archive.github.io/wasm-demo${path}`,
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
      "content",
      title,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://portable-network-archive.github.io/wasm-demo/social-preview.png",
    );
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
      "content",
      "https://portable-network-archive.github.io/wasm-demo/social-preview.png",
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      description,
    );
  });
}

test("create instructions are available without JavaScript", async ({
  page,
}) => {
  await page.goto("/create/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Create PNA Archive",
  );
  await expect(
    page.getByText("Compress files into a .pna archive", { exact: false }),
  ).toBeVisible();
});

test("extract instructions are available without JavaScript", async ({
  page,
}) => {
  await page.goto("/extract/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Extract PNA Archive",
  );
  await expect(
    page.getByText("Open and extract .pna files", { exact: false }),
  ).toBeVisible();
});

test("social preview image is exported", async ({ request }) => {
  const response = await request.get("/social-preview.png");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("image/png");
});

test("sitemap includes all public canonical pages", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const site = "https://portable-network-archive.github.io/wasm-demo";
  const expected = pages.map(({ path }) => `${site}${path}`);
  expect(urls.sort()).toEqual(expected.sort());
});

for (const [path, name] of [
  ["/create/", "PNA Archive Creator"],
  ["/extract/", "PNA File Extractor"],
]) {
  test(`static WebApplication data for ${path}`, async ({ page }) => {
    await page.goto(path);
    const json = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    expect(JSON.parse(json!)).toMatchObject({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name,
      url: `https://portable-network-archive.github.io/wasm-demo${path}`,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    });
  });
}
