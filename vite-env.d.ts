/// <reference types="vite/client" />

declare const __BASE_PATH__: string;

// vturb smart player custom element
declare namespace JSX {
  interface IntrinsicElements {
    'vturb-smartplayer': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & { id?: string; style?: React.CSSProperties },
      HTMLElement
    >;
  }
}
declare const __IS_PREVIEW__: boolean;
declare const __READDY_PROJECT_ID__: string;
declare const __READDY_VERSION_ID__: string;
declare const __READDY_AI_DOMAIN__: string;