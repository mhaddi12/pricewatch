import { basePath, isPages } from './lib/paths.mjs';

const config = { basePath, trailingSlash: true };
if (isPages) config.output = 'export';

export default config;
