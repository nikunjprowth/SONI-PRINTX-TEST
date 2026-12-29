import { redirect } from "next/navigation";

const CANONICAL_SLUGS = new Set([
  "business-cards",
  "pamphlet-printing",
  "sticker-printing",
  "brochure-printing",
  "envelopes",
  "document-files",
  "diaries-notebooks",
  "standees-display",
  "led-sign-boards",
  "customized-products",
]);

const ALIAS_REDIRECTS = {
  "visiting-cards": "/services/business-cards",
  "visiting-card": "/services/business-cards",
  flyers: "/services/pamphlet-printing",
  flyer: "/services/pamphlet-printing",
  "flyers-pamphlets": "/services/pamphlet-printing",
  "flyers-posters-pamphlets": "/services/pamphlet-printing",
  posters: "/services/pamphlet-printing",
  pamphlets: "/services/pamphlet-printing",
  stickers: "/services/sticker-printing",
  sticker: "/services/sticker-printing",
  "stickers-labels": "/services/sticker-printing",
  labels: "/services/sticker-printing",
  brochures: "/services/brochure-printing",
  brochure: "/services/brochure-printing",
  catalogue: "/services/brochure-printing",
  catalogues: "/services/brochure-printing",
  "catalogue-brochure": "/services/brochure-printing",
  "catalogue-printing": "/services/brochure-printing",
  envelope: "/services/envelopes",
  "envelope-printing": "/services/envelopes",
  "envelopes-printing": "/services/envelopes",
  "doctor-files": "/services/document-files",
  "dr-files": "/services/document-files",
  files: "/services/document-files",
  "document-folders": "/services/document-files",
  "presentation-folders": "/services/document-files",
  diaries: "/services/diaries-notebooks",
  diary: "/services/diaries-notebooks",
  "diaries-notepads": "/services/diaries-notebooks",
  notepads: "/services/diaries-notebooks",
  notepad: "/services/diaries-notebooks",
  "diary-printing": "/services/diaries-notebooks",
  "notepad-printing": "/services/diaries-notebooks",
  standees: "/services/standees-display",
  standee: "/services/standees-display",
  "standees-displays": "/services/standees-display",
  "rollup-standee": "/services/standees-display",
  "hizal-stand": "/services/standees-display",
  "iron-standee": "/services/standees-display",
  "flex-banner": "/services/standees-display",
  "led-boards": "/services/led-sign-boards",
  "led-sign": "/services/led-sign-boards",
  "lollipop-boards": "/services/led-sign-boards",
  "glow-sign-boards": "/services/led-sign-boards",
  "acrylic-led-board": "/services/led-sign-boards",
  "square-lollipop-board": "/services/led-sign-boards",
  "customized-product": "/services/customized-products",
  "custom-products": "/services/customized-products",
  "corporate-gifts": "/services/customized-products",
  "custom-merchandise": "/services/customized-products",
};

export default async function ServiceAliasRedirectPage({ params }) {
  const { slug } = await params;
  const normalized = slug?.toLowerCase().trim();

  if (normalized && ALIAS_REDIRECTS[normalized]) {
    redirect(ALIAS_REDIRECTS[normalized]);
  }

  if (normalized && CANONICAL_SLUGS.has(normalized)) {
    redirect(`/services/${normalized}`);
  }

  redirect("/#services");
}
