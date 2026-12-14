import { chromium } from "playwright";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";

const output = resolve(
  process.env.ADD8_PARITY_OUTPUT ?? "artifacts/frontend-parity",
);
const reference =
  process.env.ADD8_REFERENCE_URL ?? "https://add8.pugazhvi.com/";
const local = process.env.ADD8_LOCAL_URL ?? "http://localhost:3000/";
const widths =
  process.argv.length > 2
    ? process.argv.slice(2).map(Number)
    : [390, 639, 640, 767, 768, 1023, 1024, 1279, 1280, 1440];
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--disable-gpu", "--force-color-profile=srgb"],
});
const context = await browser.newContext({
  deviceScaleFactor: 1,
  reducedMotion: "no-preference",
});
await mkdir(output, { recursive: true });

async function prepare(page, url, width) {
  await page.bringToFront();
  const viewport = { width, height: width < 640 ? 844 : 900 };
  await page.setViewportSize(viewport);
  await page.goto(url, { waitUntil: "load", timeout: 90000 });
  await page.locator("#home h1").waitFor();
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector("#home h1")).fontFamily.includes(
        "ARCO",
      ) &&
      getComputedStyle(document.body).fontFamily.includes("Patrick Hand") &&
      document.fonts.size > 0,
  );
  await page.evaluate(async () => {
    await document.fonts.ready;
    const images = [...document.images].filter(
      (image) => image.getClientRects().length,
    );
    await Promise.all(
      images.map(async (image) => {
        image.loading = "eager";
        await image.decode();
      }),
    );
    const mascot = document.querySelector('img[src$="trusted-mascot.gif"]');
    if (mascot && "ImageDecoder" in window) {
      const file = await fetch(mascot.currentSrc);
      const decoder = new ImageDecoder({
        data: await file.arrayBuffer(),
        type: "image/gif",
      });
      const { image } = await decoder.decode({ frameIndex: 0 });
      const canvas = new OffscreenCanvas(
        image.displayWidth,
        image.displayHeight,
      );
      canvas.getContext("2d").drawImage(image, 0, 0);
      image.close();
      decoder.close();
      mascot.src = URL.createObjectURL(await canvas.convertToBlob());
      await mascot.decode();
    }
    const viewportHeight = innerHeight;
    for (
      let y = 0;
      y < document.documentElement.scrollHeight;
      y += viewportHeight / 2
    ) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolveFrame) =>
        requestAnimationFrame(() => requestAnimationFrame(resolveFrame)),
      );
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(1400);
  await freezeMotion(page, 0);
  return page.evaluate(() => {
    const rounded = (n) => Math.round(n * 1000) / 1000;
    const box = (element) => {
      const { x, y, width: w, height: h } = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return [
        rounded(x),
        rounded(y),
        rounded(w),
        rounded(h),
        style.fontFamily,
        style.opacity,
      ];
    };
    return {
      height: document.documentElement.scrollHeight,
      fonts: [...document.fonts]
        .filter((font) => font.status === "loaded")
        .map((font) => font.family + ":" + font.weight)
        .sort(),
      revealed: document.querySelectorAll(".reveal.is-visible").length,
      anchors: Object.fromEntries(
        [
          ...document.querySelectorAll(
            "main > section:not([hidden]), header, footer, h1, #nav-pill-bar",
          ),
        ].map((el, index) => [el.id || el.tagName + index, box(el)]),
      ),
    };
  });
}

async function freezeMotion(page, fraction) {
  return page.evaluate(async (progress) => {
    const animations = document
      .getAnimations()
      .filter((item) => item.effect.getTiming().iterations === Infinity);
    for (const item of animations) {
      item.pause();
      const { delay, duration } = item.effect.getTiming();
      item.currentTime = delay + duration * progress;
    }
    await Promise.all(animations.map((item) => item.ready));
    await new Promise((resolveFrame) =>
      requestAnimationFrame(() => requestAnimationFrame(resolveFrame)),
    );
    return animations
      .map((item) => {
        const { delay, duration, easing, iterations } = item.effect.getTiming();
        return [
          item.animationName,
          delay,
          duration,
          easing,
          String(iterations),
        ].join("|");
      })
      .sort();
  }, fraction);
}

async function shot(page, fullPage = false) {
  await page.bringToFront();
  await page.evaluate(
    () =>
      new Promise((resolveFrame) =>
        requestAnimationFrame(() => requestAnimationFrame(resolveFrame)),
      ),
  );
  return page.screenshot({
    fullPage,
    animations: "allow",
    caret: "hide",
    timeout: 30000,
  });
}

async function compare(name, expected, actual) {
  await Promise.all([
    writeFile(join(output, name + "-reference.png"), expected),
    writeFile(join(output, name + "-local.png"), actual),
  ]);
  const first = PNG.sync.read(expected);
  const second = PNG.sync.read(actual);
  const dimensions = [
    [first.width, first.height],
    [second.width, second.height],
  ];
  if (first.width !== second.width || first.height !== second.height)
    return { dimensions, pixels: null };
  const diff = new PNG({ width: first.width, height: first.height });
  const pixels = pixelmatch(
    first.data,
    second.data,
    diff.data,
    diff.width,
    diff.height,
    {
      threshold: 0,
      includeAA: true,
    },
  );
  const diffPath = join(output, name + "-diff.png");
  if (pixels) await writeFile(diffPath, PNG.sync.write(diff));
  else await rm(diffPath, { force: true });
  return { dimensions, pixels };
}

async function testWidth(width, overlayChecks = false) {
  const [expected, actual] = await Promise.all([
    context.newPage(),
    context.newPage(),
  ]);
  const results = {};
  const errors = [];
  actual.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(response.status() + " " + response.url());
  });
  actual.on("pageerror", (error) => errors.push(error.message));
  actual.on("console", (message) => {
    if (
      message.type() === "error" &&
      !message.location().url.endsWith("/favicon.ico")
    )
      errors.push(message.text());
  });
  try {
    const referenceLayout = await prepare(expected, reference, width);
    const referenceHome = await shot(expected, true);
    const localLayout = await prepare(actual, local, width);
    const localHome = await shot(actual, true);
    const layout = [referenceLayout, localLayout];
    results.home = await compare(width + "-home", referenceHome, localHome);
    results.layout = {
      fonts: layout.map((entry) => entry.fonts),
      reveals: layout.map((entry) => entry.revealed),
      mismatches: Object.fromEntries(
        Object.entries(layout[0].anchors)
          .filter(
            ([selector, box]) =>
              JSON.stringify(box) !==
              JSON.stringify(layout[1].anchors[selector]),
          )
          .map(([selector, box]) => [
            selector,
            [box, layout[1].anchors[selector]],
          ]),
      ),
    };
    if (!overlayChecks) return results;

    const both = async (callback) => {
      const values = [];
      for (const page of [expected, actual]) {
        await page.bringToFront();
        values.push(await callback(page));
      }
      return values;
    };
    const capture = async (name) => {
      await both((page) => page.mouse.move(0, 0));
      await both((page) => page.waitForTimeout(440));
      if (name !== "animation-midpoint") {
        await both((page) => freezeMotion(page, 0));
      }
      const position = await expected.evaluate(() => window.scrollY);
      await both((page) =>
        page.evaluate(
          (top) => window.scrollTo({ top, behavior: "instant" }),
          position,
        ),
      );
      results[name] = await compare(
        width + "-" + name,
        await shot(expected),
        await shot(actual),
      );
    };

    await both((page) => page.waitForTimeout(200));
    const timing = await both((page) => freezeMotion(page, 0.5));
    if (JSON.stringify(timing[0]) !== JSON.stringify(timing[1]))
      throw new Error("Animation settings differ");
    await capture("animation-midpoint");
    await both((page) => freezeMotion(page, 0));

    const click = (selector) => both((page) => page.locator(selector).click());
    const press = (key) => both((page) => page.keyboard.press(key));
    const wait = (selector) =>
      both((page) => page.locator(selector).waitFor({ state: "attached" }));

    if (width < 1024) {
      await click("#menu-open-btn");
      await click("#drawer-shop-toggle");
      await wait(
        "#mobile-drawer[aria-hidden=false] #drawer-shop-toggle[aria-expanded=true]",
      );
      await capture("mobile-menu");
      await click('#drawer-shop-sub [data-pack="15"]');
    } else {
      await both((page) => page.locator("#desktop-shop-btn").focus());
      await press("ArrowDown");
      await wait('#desktop-shop-menu [role="menuitem"]:focus');
      await press("ArrowDown");
      await wait('#desktop-shop-menu [data-pack="30"]:focus');
      await press("ArrowUp");
      await capture("shop-dropdown");
      await press("Enter");
    }

    await wait("#shop-sheet[aria-hidden=false]");
    await capture("quick-shop");
    await click("#shop-qty-plus");
    await click("#add-to-cart-btn");
    await wait(
      '#cart-drawer[aria-hidden=false] [data-cart-inc="add8-junior-trial-15"]',
    );
    await capture("cart");

    const assertText = async (selector, text) => {
      await both(async (page) => {
        const found = (await page.locator(selector).textContent()).trim();
        if (found !== text)
          throw new Error(
            selector + " returned " + found + ", expected " + text,
          );
      });
    };

    await assertText("#cart-subtotal", "₹1,498");
    await click('[data-cart-dec="add8-junior-trial-15"]');
    await assertText(
      "#shipping-note",
      "Add ₹250 more to unlock FREE priority delivery!",
    );
    await click('[data-cart-inc="add8-junior-trial-15"]');
    await click('[data-apply-coupon="SUPER150"]');
    await assertText("#cart-subtotal", "₹1,348");
    await click("#cart-remove-coupon-btn");
    await click("#cart-close-btn");
    await wait("#cart-drawer[aria-hidden=true]");
    await both((page) =>
      page.locator("#toast.is-visible").waitFor({ state: "detached" }),
    );

    await click("#search-toggle-btn");
    await both((page) => page.locator("#search-input:focus").waitFor());
    await capture("search");

    async function search(query, expectJump = false) {
      await both(async (page) => {
        const input = page.locator("#search-input");
        await input.fill(query);
        await input.press("Enter");
        if (expectJump) {
          await page
            .locator('#search-toggle-btn[aria-expanded="false"]')
            .waitFor();
          await page.waitForTimeout(850);
        }
      });
    }

    await search("unmatched");
    await assertText(
      "#toast",
      'Try "7 essentials", "moringa", or "Dr. Monisha"',
    );
    await both((page) =>
      page.locator("#toast.is-visible").waitFor({ state: "detached" }),
    );
    await search("moringa", true);

    await click('[data-essential="care"]:visible');
    await assertText("#essential-title", "Care");
    await capture("essential");

    await click('[data-scoop-pin="dha"]');
    await click('[data-scoop-more="dha"]');
    await wait("#story-modal[aria-hidden=false]");
    await assertText("#modal-title", "Algal DHA (Omega-3) — Brain Support");
    await capture("scoop-modal");
    await press("Escape");

    await click("#open-discover-nutrition-btn");
    await wait("#story-modal[aria-hidden=false]");
    await assertText("#modal-title", "Nutrition Facts (Per 1 Sachet — 15g)");
    await capture("nutrition");
    await press("Escape");

    await click("#open-story-btn");
    await wait("#story-modal[aria-hidden=false]");
    await assertText("#modal-title", "Our Story — Dr. Monisha Bakthavatsalam");
    await capture("founder-story");
    await click("#modal-close-btn");

    await both((page) =>
      page.locator("#newsletter-form").evaluate((form) => form.requestSubmit()),
    );
    await assertText(
      "#newsletter-feedback",
      "Please enter a valid email address.",
    );
    await both((page) =>
      page.locator("#newsletter-email").fill("example@example.com"),
    );
    await both((page) =>
      page.locator("#newsletter-form").evaluate((form) => form.requestSubmit()),
    );
    await assertText(
      "#newsletter-feedback",
      "Thank you for subscribing to add8 updates!",
    );
    await both((page) =>
      page.evaluate(() =>
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "instant",
        }),
      ),
    );
    await capture("newsletter");
    results.interactions = "passed";
  } catch (error) {
    results.error = error.stack;
  } finally {
    results.browserErrors = errors;
    await Promise.all([expected.close(), actual.close()]);
    console.log(JSON.stringify({ width, ...results }));
  }
  return results;
}

async function testTouch() {
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  try {
    const page = await mobile.newPage();
    for (const url of [reference, local]) {
      await page.goto(url, { waitUntil: "load" });
      await page.locator("#menu-open-btn").tap();
      await page
        .locator("#mobile-drawer[aria-hidden=false] #drawer-shop-toggle")
        .tap();
      await page.locator('#drawer-shop-sub [data-pack="30"]').tap();
      await page
        .locator("#shop-sheet[aria-hidden=false] #add-to-cart-btn")
        .tap();
      const cart = page.locator("#cart-drawer[aria-hidden=false]");
      const subtotal = (
        await cart.locator("#cart-subtotal").textContent()
      ).trim();
      if (subtotal !== "₹1,299")
        throw new Error("Unexpected touch cart subtotal at " + url);
      await cart.locator("#cart-close-btn").tap();
      await page
        .locator("#cart-drawer[aria-hidden=true]")
        .waitFor({ state: "attached" });
      const motion = await page
        .locator(".float-slow")
        .first()
        .evaluate((element) => getComputedStyle(element).animationName);
      if (motion !== "none")
        throw new Error(
          "Reduced motion did not disable leaf animation at " + url,
        );
    }
    return { status: "passed" };
  } catch (error) {
    return { status: "failed", error: error.stack };
  } finally {
    await mobile.close();
  }
}

try {
  const results = [];
  for (const width of widths) {
    results.push({
      width,
      ...(await testWidth(width, width === 390 || width === 1440)),
    });
  }
  const touch = widths.includes(390)
    ? await testTouch()
    : { status: "skipped" };
  await writeFile(
    join(output, "report.json"),
    JSON.stringify(
      { browser: browser.version(), reference, local, touch, results },
      null,
      2,
    ),
  );
  if (
    touch.status === "failed" ||
    results.some(
      (result) =>
        result.error ||
        result.browserErrors.length ||
        Object.values(result).some(
          (entry) =>
            entry &&
            typeof entry === "object" &&
            "pixels" in entry &&
            entry.pixels !== 0,
        ),
    )
  ) {
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
