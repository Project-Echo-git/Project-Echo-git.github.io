import type * as Preset from '@docusaurus/preset-classic';
import type {Config} from '@docusaurus/types';
import site from './src/data/site.json';

const config: Config = {
  title: 'Project Echo',
  tagline: 'Building the first rescue humanoid in the Netherlands.',
  favicon: 'img/favicon.svg',

  url: 'https://project-echo-git.github.io',
  baseUrl: '/',
  organizationName: 'Project-Echo-git',
  projectName: 'Project-Echo-git.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  presets: [
    [
      'classic',
      {
        docs: {sidebarPath: './sidebars.ts'},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/gen/social-card.jpg',
    colorMode: {defaultMode: 'dark', disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {
      title: 'Project Echo',
      logo: {alt: '', src: 'img/logo-orange.svg', width: 34, height: 34},
      items: [
        {to: '/#partners', label: 'Partners', position: 'right', activeBaseRegex: '^$'},
        {to: '/#robots', label: 'Robots', position: 'right', activeBaseRegex: '^$'},
        {to: '/#team', label: 'Team', position: 'right', activeBaseRegex: '^$'},
        {href: site.openSource, label: 'Wiki', position: 'right'},
        {
          to: '/#partner-with-us',
          label: 'Partner with us',
          position: 'right',
          className: 'navbar-cta',
          activeBaseRegex: '^$',
        },
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
