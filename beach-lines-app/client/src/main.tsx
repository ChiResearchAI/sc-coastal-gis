import esriConfig from "@arcgis/core/config.js";
import { setAssetPath as setMapAssetPath } from "@arcgis/map-components";
import { setAssetPath as setCalciteAssetPath } from "@esri/calcite-components";
import { createRoot } from "react-dom/client";
import "@arcgis/core/assets/esri/themes/light/main.css";
import "@esri/calcite-components/main.css";
import "@arcgis/map-components/components/arcgis-home";
import "@arcgis/map-components/components/arcgis-map";
import "@arcgis/map-components/components/arcgis-scale-bar";
import "@arcgis/map-components/components/arcgis-zoom";
import "@esri/calcite-components/components/calcite-button";
import "@esri/calcite-components/components/calcite-loader";
import "@esri/calcite-components/components/calcite-notice";
import "./styles.css";
import { App } from "./App";

// Served from this site, never from a CDN.
esriConfig.assetsPath = "/assets/arcgis";
setMapAssetPath(new URL("/assets/map-components/", location.origin));
setCalciteAssetPath(new URL("/assets/calcite/", location.origin));

createRoot(document.getElementById("root")!).render(<App />);
