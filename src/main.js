import { setOptions } from "@googlemaps/js-api-loader";
import { A2UIRenderer, themeStyleSheet } from "@googlemaps/a2ui/lit";
import { LitElement } from "lit";

setOptions({ key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY, v: "alpha" });
document.adoptedStyleSheets = [...document.adoptedStyleSheets, themeStyleSheet];

const a2ui = (message) => ({ type: "a2ui", message });
const renderer = new A2UIRenderer();
renderer.processResponse([
  a2ui({ version: "v0.9", createSurface: { surfaceId: "s", catalogId: "a2ui://maps-agentic-ui-catalog.json" } }),
  a2ui({
    version: "v0.9",
    updateComponents: {
      surfaceId: "s",
      components: [
        { id: "root", component: "Column", children: ["map"] },
        {
          id: "map",
          component: "GoogleMap",
          mode: "roadmap",
          markers: [
            { lat: 45.518729, lng: -73.5778979, label: "Pin A" },
            { lat: 45.5159163, lng: -73.5582483, label: "Pin B" },
            { lat: 45.5012242, lng: -73.5564822, label: "Pin C" },
          ],
        },
      ],
    },
  }),
]);

// With ?fix (the checkbox on the page), give <a2ui-googlemap> Lit's default (shadow DOM) render
// root back, instead of the light-DOM one A2uiLitElement uses since @a2ui/web_core 0.11.
// The pins then render. `new A2UIRenderer()` above has registered the element.
const fix = new URLSearchParams(location.search).has("fix");
if (fix) {
  customElements.get("a2ui-googlemap").prototype.createRenderRoot = LitElement.prototype.createRenderRoot;
}
document.querySelector("#status").textContent = fix
  ? "With the workaround: pins A, B and C render."
  : "Without the workaround (as shipped in 0.1.12): the map renders, pins A, B and C don't.";

// The workaround has to be in place before <a2ui-googlemap> is created, so the toggle reloads.
const toggle = document.querySelector("#fix");
toggle.checked = fix;
toggle.addEventListener("change", () => {
  location.search = toggle.checked ? "?fix" : "";
});

const providers = document.createElement("maui-providers");
const surface = document.createElement("a2ui-surface");
surface.surface = renderer.getSurface("s");
providers.append(surface);
document.querySelector("#app").append(providers);
