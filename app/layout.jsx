import './globals.css';
import { asset } from '../lib/paths.mjs';

export const metadata = {
  title: { default: 'Supplier Price List Comparison Tool for Cafés | PriceWatch', template: '%s | PriceWatch' },
  description: 'Compare supplier CSV price lists by SKU. See price increases, decreases and weekly cost changes for your café or restaurant.',
  icons: {
    icon: { url: asset('/assets/pricewatch-mark.svg'), type: 'image/svg+xml' },
    apple: { url: asset('/assets/pricewatch-touch.png'), sizes: '180x180' },
  },
};

function Brand() {
  return <a className="brand" href={asset('/')}>
    <img className="brand-mark" src={asset('/assets/pricewatch-mark.svg')} width="36" height="36" alt="" />
    <span>PriceWatch</span>
  </a>;
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="stylesheet" href={asset('/assets/type.css')} />
        {process.env.PRICEWATCH_DISABLE_CLARITY !== '1' && <script dangerouslySetInnerHTML={{ __html: `
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zpcag05epa");
        ` }} />}
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header"><div className="shell site-nav">
          <Brand />
          <nav aria-label="Main navigation" className="space-x-5">
            <a href={asset('/pricing/')}>Free access</a>
            <a href={asset('/supplier-price-list-guide/')}>CSV guide</a>
          </nav>
          <a className="btn btn-primary" href={asset('/#compare')}>Open comparison</a>
        </div></header>
        <div id="main-content" tabIndex={-1}>{children}</div>
        <footer className="site-footer"><div className="shell footer-inner flex-wrap py-3">
          <Brand />
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={asset('/pricing/')}>Free access</a>
            <a href={asset('/supplier-price-list-guide/')}>Supplier CSV guide</a>
            <a href={asset('/about/')}>About PriceWatch</a>
            <a href={asset('/terms/')}>Terms</a>
            <a href={asset('/privacy/')}>Privacy</a>
            <a href={asset('/sponsor/')}>Sponsor PriceWatch</a>
            <a href="https://haddidev.xyz/#contact">Contact</a>
          </nav>
        </div></footer>
      </body>
    </html>
  );
}
