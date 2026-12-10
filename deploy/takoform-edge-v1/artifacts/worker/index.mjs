const DEFAULT_TITLE = "My Dashboard";
const DEFAULT_SUBTITLE = "Hosted on Takosumi";

function readSetting(value, fallback) {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function buildConfigYaml(env) {
  const title = readSetting(env?.SITE_TITLE, DEFAULT_TITLE);
  const subtitle = readSetting(env?.SITE_SUBTITLE, DEFAULT_SUBTITLE);

  return [
    "---",
    "pageInfo:",
    `  title: ${JSON.stringify(title)}`,
    `  description: ${JSON.stringify(subtitle)}`,
    '  logo: "/web-icons/dashy-logo.png"',
    "  navLinks:",
    '    - title: "Dashy Docs"',
    '      path: "https://dashy.to/docs"',
    '      target: "newtab"',
    '    - title: "GitHub"',
    '      path: "https://github.com/Lissy93/dashy"',
    '      target: "newtab"',
    "appConfig:",
    '  theme: "one-dark"',
    '  layout: "auto"',
    '  iconSize: "medium"',
    "  statusCheck: false",
    "  preventWriteToDisk: true",
    "  hideComponents:",
    "    hideHeading: false",
    "    hideNav: false",
    "    hideSearch: false",
    "    hideSettings: false",
    "  webSearch:",
    "    disableWebSearch: false",
    '    searchEngine: "duckduckgo"',
    '    openingMethod: "newtab"',
    "    openUrlsDirectly: true",
    "sections:",
    '  - name: "Overview"',
    '    icon: "fas fa-clock"',
    "    widgets:",
    '      - type: "clock"',
    '        label: "World Clock (UTC)"',
    "        options:",
    '          timeZone: "UTC"',
    '          customCityName: "UTC"',
    "          hideSeconds: false",
    '      - type: "clock"',
    '        label: "Tokyo"',
    "        options:",
    '          timeZone: "Asia/Tokyo"',
    '          customCityName: "Tokyo"',
    "          hideSeconds: false",
    '  - name: "Getting Started"',
    '    icon: "fas fa-rocket"',
    "    items:",
    '      - title: "Dashy Documentation"',
    '        description: "Guides for customizing sections, widgets, and themes"',
    '        icon: "fas fa-book"',
    '        url: "https://dashy.to/docs"',
    '        target: "newtab"',
    '      - title: "Configuration Reference"',
    '        description: "Full schema reference for conf.yml options"',
    '        icon: "fas fa-sliders-h"',
    '        url: "https://dashy.to/docs/configuring"',
    '        target: "newtab"',
    '      - title: "Widget Showcase"',
    '        description: "Explore built-in widgets for your dashboard"',
    '        icon: "fas fa-th-large"',
    '        url: "https://dashy.to/docs/widgets"',
    '        target: "newtab"',
    '      - title: "Dashy on GitHub"',
    '        description: "Source code, releases, and community discussions"',
    '        icon: "si-github"',
    '        url: "https://github.com/Lissy93/dashy"',
    '        target: "newtab"',
    '  - name: "Quick Links"',
    '    icon: "fas fa-bookmark"',
    "    items:",
    '      - title: "GitHub"',
    '        description: "Repositories, issues, and pull requests"',
    '        icon: "si-github"',
    '        url: "https://github.com"',
    '        target: "newtab"',
    '      - title: "MDN Web Docs"',
    '        description: "Web platform and API documentation"',
    '        icon: "si-mdnwebdocs"',
    '        url: "https://developer.mozilla.org"',
    '        target: "newtab"',
    '      - title: "Wikipedia"',
    '        description: "Free online encyclopedia"',
    '        icon: "si-wikipedia"',
    '        url: "https://www.wikipedia.org"',
    '        target: "newtab"',
    '      - title: "Takosumi"',
    '        description: "Self-hosted application workspace"',
    '        icon: "fas fa-cubes"',
    '        url: "https://takosumi.com"',
    '        target: "newtab"',
    "",
  ].join("\n");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (
      url.pathname === "/conf.yml" &&
      (request.method === "GET" || request.method === "HEAD")
    ) {
      const yaml = buildConfigYaml(env);
      return new Response(request.method === "HEAD" ? null : yaml, {
        status: 200,
        headers: {
          "content-type": "application/yaml; charset=utf-8",
          "cache-control": "no-cache",
        },
      });
    }
    if (env?.ASSETS && typeof env.ASSETS.fetch === "function") {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not Found", { status: 404 });
  },
};
