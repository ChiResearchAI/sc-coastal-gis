// Runs the real app in Chromium. Start the service first; see the README.
import { AxeBuilder } from "@axe-core/playwright";
import { chromium, type Browser, type Page } from "playwright";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

const url = process.env.APP_URL ?? "http://127.0.0.1:5080";
const PARCEL = 48925; // Harbor Island, crossed by the 2026 setback line
const HILTON_HEAD = 10;

let browser: Browser;
let page: Page;

beforeAll(async () => {
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: "localhost,127.0.0.1" } : undefined,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
});
afterAll(() => browser.close());
beforeEach(async () => { page = await (await browser.newContext()).newPage(); });
afterEach(() => page.context().close());

async function expectAccessible() {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
}

describe("WCAG 2.1 A and AA automated checks", () => {
  for (const [name, path, ready] of [
    ["home", "/", "h1"],
    ["beach", `/?beach=${HILTON_HEAD}`, "h1:has-text('Hilton Head')"],
    ["parcel", `/?parcel=${PARCEL}`, "h1:has-text('Parcel')"],
    ["report", `/?parcel=${PARCEL}&report`, ".map-picture img"],
  ]) {
    for (const width of [1440, 320]) {
      it(`${name} at ${width}px`, async () => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(url + path);
        await page.waitForSelector(ready, { timeout: 90_000 });
        await page.waitForTimeout(3000);
        await expectAccessible();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});

describe("finding a place", () => {
  it("finds a parcel by number using only the keyboard", async () => {
    await page.goto(url);
    await page.getByRole("radio", { name: "Parcel number" }).focus();
    await page.keyboard.press("Space");
    await page.keyboard.press("Tab");
    await page.keyboard.type("R300 020 00A 0137");
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: /R30002000A01370000/ }).focus();
    await page.keyboard.press("Enter");
    await page.getByText("The setback line crosses this parcel.").first().waitFor();
    expect(await page.evaluate(() => document.activeElement?.className)).toBe("details");
    expect(page.url()).toContain(`parcel=${PARCEL}`);
  });

  it("opens a beach from the list and goes back", async () => {
    await page.goto(url);
    await page.getByRole("radio", { name: "Beach" }).check();
    await page.getByRole("combobox").selectOption({ label: "Folly Beach" });
    await page.getByRole("heading", { level: 1, name: "Folly Beach" }).waitFor();
    await page.getByText("no setback line or long-term rate for this beach").waitFor();
    await page.goBack();
    await page.getByRole("heading", { level: 1, name: /See where/ }).waitFor();
  });

  it("offers the parcels near an address", async () => {
    await page.route("**/api/addresses**", (route) => route.fulfill({
      json: { matchedAddress: "1 TEST ST", nearbyParcels: [{ id: PARCEL, pin: null, altPin: "R1", county: "Beaufort", beachName: "Harbor Island" }] },
    }));
    await page.goto(url);
    await page.getByLabel(/Street address/).fill("1 test st");
    await page.getByRole("button", { name: "Find address" }).click();
    await page.getByRole("button", { name: /Parcel R1/ }).waitFor();
  });

  it("searches an example address with one click, and from a link", async () => {
    await page.route("**/api/addresses**", (route) => route.fulfill({
      json: { matchedAddress: "1 CENTER ST", nearbyParcels: [{ id: PARCEL, pin: null, altPin: "R1", county: "Charleston", beachName: "Folly Beach" }] },
    }));
    await page.goto(url);
    await page.getByRole("button", { name: "1 Center St, Folly Beach, SC" }).click();
    await page.getByRole("button", { name: /Parcel R1/ }).waitFor();
    expect(await page.getByLabel(/Street address/).inputValue()).toBe("1 Center St, Folly Beach, SC");
    await page.goto(`${url}/?address=1+Center+St`);
    await page.getByRole("button", { name: /Parcel R1/ }).waitFor();
  });

  it("explains when address search is down", async () => {
    await page.route("**/api/addresses**", (route) => route.fulfill({ status: 503 }));
    await page.goto(url);
    await page.getByLabel(/Street address/).fill("1 test st");
    await page.keyboard.press("Enter");
    await page.getByText("Address search isn't available right now").waitFor();
  });
});
