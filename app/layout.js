// Shell for the static pages. Page bodies come from content/pages.json (see scripts/gen-content.mjs).
// Plain <script> tags and plain <a> links on purpose: the page scripts (system.js, motion, moments, bold.js)
// set themselves up once per full page load, so client-side navigation would leave them dead.
const tokens = `:root {
  --p-bg: #f3f1ea; --p-surface: #e9e6dc; --p-ink: #0a2a33; --p-muted: #3f5a64;
  --p-accent: #0c4152; --p-accent-ink: #f3f1ea; --p-action: #0c4152; --p-action-ink: #f3f1ea;
  --p-inv-bg: #0a2a33; --p-inv-surface: #1a363e; --p-inv-ink: #f3f1ea; --p-inv-muted: #949fa0;
  --p-inv-accent: #f3f1ea; --p-inv-accent-ink: #0a2a33; --p-inv-action: #f3f1ea; --p-inv-action-ink: #0a2a33;
  --font-display: "Hanken Grotesk", system-ui, sans-serif;
  --font-text: "Hanken Grotesk", system-ui, sans-serif;
  --display-weight: 500; --display-tracking: -0.03em; --display-tracking-xl: -0.038em;
}`;
const org = { "@context": "https://schema.org", "@type": "Organization", name: "BB3 Advertising", url: "https://www.bb3advertising.com", email: "Hello@bb3advertising.com", founder: { "@type": "Person", name: "Ariel Brooks Benz" }, parentOrganization: { "@type": "Organization", name: "Megabite LLC" } };
const enter = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const css = ["/assets/system.css", "/assets/ui/cards.css", "/assets/motion/motion.css", "/assets/layout/layout.css", "/assets/icons/icon.css", "/css/page.css?v=14", "/css/bold.css?v=14"];

export const metadata = {
  metadataBase: new URL("https://www.bb3advertising.com"),
  icons: { icon: "/assets/img/logo-reverse.png" },
  openGraph: { type: "website", images: ["/assets/img/hero.jpg"] },
  twitter: { card: "summary_large_image" },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f3f1ea" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="solid" data-motion suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap" rel="stylesheet" />
        {css.slice(0, 5).map(h => <link key={h} rel="stylesheet" href={h} />)}
        <style dangerouslySetInnerHTML={{ __html: tokens }} />
        {css.slice(5).map(h => <link key={h} rel="stylesheet" href={h} />)}
        <script dangerouslySetInnerHTML={{ __html: enter }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <script type="module" src="/assets/system.js" />
        <script type="module" src="/assets/motion/motion.js" />
        <script type="module" src="/assets/layout/layout.js" />
        <script src="/assets/vendor/motion.js" defer />
        <script src="/assets/flair.js?v=4" defer />
        <script src="/assets/bold.js?v=1" defer />
      </body>
    </html>
  );
}
