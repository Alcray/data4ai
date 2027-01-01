import { writeFile } from "node:fs/promises";

const [url, selector, output, width = "1440", height = "1100"] = process.argv.slice(2);

if (!url || !selector || !output) {
  throw new Error("Usage: node scripts/capture-web-element.mjs <url> <selector> <output> [width] [height]");
}

const target = await fetch(`http://127.0.0.1:9223/json/new?${encodeURIComponent(url)}`, {
  method: "PUT",
}).then((response) => response.json());

const socket = new WebSocket(target.webSocketDebuggerUrl);
const pending = new Map();
let nextId = 1;

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) return;
  const promise = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) promise.reject(new Error(message.error.message));
  else promise.resolve(message.result);
});

await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }));
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: Number(width),
  height: Number(height),
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.navigate", { url });
await new Promise((resolve) => setTimeout(resolve, 5000));
await send("Runtime.evaluate", {
  expression: `(() => {
    const decline = [...document.querySelectorAll("button")].find((button) => button.textContent?.trim() === "Decline");
    decline?.click();
    const node = document.querySelector(${JSON.stringify(selector)});
    if (!node) throw new Error("Selector not found: ${selector.replaceAll('"', '\\"')}");
    if (${JSON.stringify(selector)} !== ".reveal.lecture-deck") node.scrollIntoView({ block: "center", inline: "center" });
  })()`,
});
await new Promise((resolve) => setTimeout(resolve, 1200));
const viewportCapture = selector === ".reveal.lecture-deck";
let screenshotOptions = { format: "png" };
if (!viewportCapture) {
  const dimensions = await send("Runtime.evaluate", {
    expression: `(() => {
      const rect = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();
      return { x: rect.x + scrollX, y: rect.y + scrollY, width: rect.width, height: rect.height };
    })()`,
    returnByValue: true,
  });
  const rect = dimensions.result.value;
  screenshotOptions = {
    ...screenshotOptions,
    captureBeyondViewport: true,
    clip: { x: rect.x, y: rect.y, width: rect.width, height: rect.height, scale: 1 },
  };
}
const shot = await send("Page.captureScreenshot", screenshotOptions);
await writeFile(output, Buffer.from(shot.data, "base64"));
socket.close();
