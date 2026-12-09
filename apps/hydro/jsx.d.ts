import type { JSX as HydroJSX } from "hydro-js/jsx-runtime";

declare global {
  namespace JSX {
    type Element = HydroJSX.Element;
    interface IntrinsicElements extends HydroJSX.IntrinsicElements {}
  }
}
