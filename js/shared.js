// Shared by every inner page: nav, footer, store buttons, roles, falling icons, scroll reveal.
import { mountNav } from './components/nav.js';
import { mountFooter } from './components/footer.js';
import { mountStores } from './components/storeButtons.js';
import { mountRoles } from './components/roles.js';
import { mountFalling } from './components/fallingIcons.js';
import { mountReveal } from './components/reveal.js';
import { ROLES } from './data/roles.js';
import { mountMap } from './components/map.js';
import { fixInlineImages } from './components/assetUrl.js';
import { mountStory } from './components/blocks.js';

fixInlineImages();
mountNav(document.querySelector('#top'));
mountFooter(document.querySelector('#site-footer'));
mountStores();
document.querySelectorAll('[data-roles]').forEach(el => mountRoles(el, ROLES));
mountStory();
mountMap(document.querySelector('[data-map]'));
mountFalling();
mountReveal();
