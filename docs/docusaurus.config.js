// @ts-check

const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Analscript',
  tagline: 'A modern approach to make anally fast stuff.',
  favicon: 'img/favicon.ico',
  url: 'https://analscript.airscript.it',
  baseUrl: '/',

  // Cloudflare Pages serves /page from page.html; folder output would redirect to /page/.
  trailingSlash: false,
  organizationName: 'airscripts',
  projectName: 'analscript',
  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        blog: false,

        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/airscripts/analscript/edit/main/docs',
        },

        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'https://raw.githubusercontent.com/airscripts/analscript/main/assets/images/cover.png',

      navbar: {
        title: 'Analscript',

        logo: {
          alt: 'Analscript Logo',
          src: 'https://raw.githubusercontent.com/airscripts/analscript/main/assets/images/logo.png',
        },

        items: [
          {
            label: 'Docs',
            position: 'left',
            type: 'docSidebar',
            sidebarId: 'sidebar',
          },

          {
            href: 'https://github.com/airscripts/analscript',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',

        links: [
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/airscripts/analscript',
              },

              {
                label: 'Airscript',
                href: 'https://github.com/airscripts',
              },
            ],
          },
        ],

        copyright: `Copyright © ${new Date().getFullYear()} Airscript. Built with Docusaurus.`,
      },

      prism: {
        theme: themes.github,
        darkTheme: themes.dracula,

        // Bash is not in the default language set, and the guides use it.
        additionalLanguages: ['bash'],
      },
    }),
};

module.exports = config;
