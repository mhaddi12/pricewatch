import './globals.css';
import { asset } from '../lib/paths.mjs';
import { Icon } from './ui-icon.jsx';

export const metadata = {
  title: { default: 'Supplier Price List Comparison Tool for Cafés | PriceWatch', template: '%s | PriceWatch' },
  description: 'Compare supplier CSV price lists by SKU. See price increases, decreases and weekly cost changes for your café or restaurant.',
  icons: { icon: asset('/assets/favicon.svg') },
};

function Brand() {
  return <a className="brand" href={asset('/')}><span className="brand-mark"><Icon name="chart-no-axes-combined" prefix={asset('')} /></span>PriceWatch</a>;
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href={asset('/assets/type.css')} /></head>
      <body>
        <header className="site-header"><div className="shell site-nav">
          <Brand />
          <nav aria-label="Main navigation"><a href={asset('/supplier-price-list-guide/')}>CSV guide</a></nav>
          <a className="btn btn-primary" href={asset('/#compare')}>Open comparison</a>
        </div></header>
        {children}
        <footer className="site-footer"><div className="shell footer-inner">
          <Brand />
          <a href={asset('/supplier-price-list-guide/')}>Supplier CSV guide</a>
        </div></footer>
      </body>
    </html>
  );
}

