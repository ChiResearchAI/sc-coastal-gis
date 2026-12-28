/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "true" builds the copy that reads saved files instead of the C# service. */
  readonly VITE_STATIC?: string;
  /** Where the Esri and Calcite files are, when they are not in this app's own assets folder. */
  readonly VITE_ASSETS?: string;
}
