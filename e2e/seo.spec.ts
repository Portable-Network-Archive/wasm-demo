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
