import { SLIDES } from './data/slides.js';
import { VENDORS } from './data/vendors.js';
import { STEPS } from './data/content.js';
import { ROLES } from './data/roles.js';
import { mountNav } from './components/nav.js';
import { mountFooter } from './components/footer.js';
import { mountStores } from './components/storeButtons.js';
import { mountRoles } from './components/roles.js';
import { mountSteps, mountPhone } from './components/content.js';
import { mountFalling } from './components/fallingIcons.js';
import { mountReveal } from './components/reveal.js';
import { Ring } from './components/ring.js';
import { Stack } from './components/stack.js';
import { mountStory } from './components/blocks.js';

const $ = s => document.querySelector(s);

mountNav($('#top'));
mountFooter($('#site-footer'));
mountStores();
mountRoles($('[data-roles]'), ROLES);
mountStory();
mountSteps($('#steps'), STEPS);
mountPhone($('#phone'), VENDORS);
new Ring($('#ringwrap'), SLIDES);
new Stack($('#stack'), VENDORS);
mountFalling();
mountReveal();
