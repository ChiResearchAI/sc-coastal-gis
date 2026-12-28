// Runs the real app in Chromium. Start the service first; see the README.
import { AxeBuilder } from "@axe-core/playwright";
import { chromium, type Browser, type Page } from "playwright";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

const url = process.env.APP_URL ?? "http://127.0.0.1:5081";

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

describe("WCAG 2.1 A and AA automated checks", () => {
  for (const [name, path, ready] of [
    ["overview", "/?indicator=seasonal", ".county-names span"],
    ["county", "/?county=45019&indicator=coastalFlood", ".county-names span"],
    ["report", "/?county=45051&report=1", ".map-frame img"],
  ]) {
    for (const width of [1440, 320]) {
      it(`${name} at ${width}px`, async () => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(url + path);
        await page.waitForSelector(ready, { state: "attached", timeout: 90_000 });
        await page.getByText("Show these figures as a table").click();
        await page.waitForTimeout(2000);
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      });
    }
  }
});

it("moves from an indicator to a county to its report and back", async () => {
  await page.goto(url);
  await page.getByLabel("Show on the map").selectOption({ label: "Seasonal homes" });
  await page.getByRole("heading", { level: 1, name: "Seasonal homes" }).waitFor();
  await page.getByRole("combobox", { name: "County" }).selectOption({ label: "Horry" });
  await page.getByRole("heading", { level: 1, name: "Horry County" }).waitFor();
  expect(await page.evaluate(() => document.activeElement?.className)).toBe("details");
  await page.getByRole("button", { name: "Open the county report" }).click();
  await page.getByText("county profile").waitFor();
  expect(page.url()).toContain("report=1");
  await page.goBack();
  await page.goBack();
  await page.getByRole("heading", { level: 1, name: "Seasonal homes" }).waitFor();
});

it("opens a county from the map", async () => {
  await page.goto(url);
  const name = page.locator(".county-names span", { hasText: "Horry" });
  await name.waitFor({ state: "attached", timeout: 90_000 });
  await page.waitForTimeout(5000);
  const box = (await name.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.getByRole("heading", { level: 1, name: "Horry County" }).waitFor();
});

it("explains when the figures can't be loaded", async () => {
  await page.route("**/api/dashboard", (route) => route.fulfill({ status: 503 }));
  await page.goto(url);
  await page.getByText("The figures couldn't be loaded.").waitFor();
});

it("downloads the figures", async () => {
  const csv = await (await page.request.get(`${url}/api/coastal-counties.csv`)).text();
  // Fourteen indicators for eight counties, and eleven of them for the state, plus the heading.
  expect(csv.trim().split("\r\n")).toHaveLength(14 * 8 + 11 + 1);
});
