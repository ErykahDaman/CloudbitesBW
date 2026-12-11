// Site-wide settings. Change a link here and every page that imports it updates.
export const SITE = { name: 'CloudBitesBW', founder: { name: 'MatchAPro', url: 'https://matchapro.org/' } };

export const STORES = {
  ios: 'https://apps.apple.com/bw/app/cloudbites/id6748842958',
  android: 'https://play.google.com/store/apps/details?id=com.cloudBites.user'
};

export const CONTACT = { phone: '+267 75393230', tel: '+26775393230', whatsapp: '26775393230', email: 'businessdev@cloudbitesbw.com' };

// Legal pages (Termly). Full https:// links open in a new tab.
export const LEGAL = {
  terms: 'https://app.termly.io/policy-viewer/policy.html?policyUUID=0dea5b58-2333-45e5-9d06-4268645b58ba',
  privacy: 'https://app.termly.io/policy-viewer/policy.html?policyUUID=52c90ec1-6e14-4015-83a7-315114e2fbc0',
  returns: 'https://app.termly.io/policy-viewer/policy.html?policyUUID=cd7fcfae-bee8-4e2a-a7ae-708247b4d757'
};

// Rename the hrefs here if your page files are named differently.
export const PAGES = {
  menu: { label: 'List your menu', href: 'list-your-menu.html' },
  deliver: { label: 'Deliver & Earn', href: 'deliver-and-earn.html' },
  about: { label: 'About Us', href: 'about.html' },
  contact: { label: 'Contact Us', href: 'contact.html' }
};

export const NAV = [PAGES.menu, PAGES.deliver, PAGES.about, PAGES.contact];

export const FOOTER = [
  { title: 'Services', links: [PAGES.menu, PAGES.deliver] },
  { title: 'Company', links: [PAGES.about, PAGES.contact] },
  { title: 'Legal', links: [
    { label: 'Terms of Use', href: LEGAL.terms },
    { label: 'Privacy Policy', href: LEGAL.privacy },
    { label: 'Return Policy', href: LEGAL.returns }
  ] }
];

// Office pin for the map on the Deliver & Earn page. To move the pin, right-click the exact spot in Google Maps,
// click the coordinates at the top of the menu to copy them, and paste them here (lat first, then lng).
export const OFFICE = { name: 'CloudBites HQ', area: 'Gaborone CBD, next to The Fields', lat: -24.653923, lng: 25.9045296 };
