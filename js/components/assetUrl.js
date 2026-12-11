// A relative url() stored in a CSS variable is resolved against the STYLESHEET (css/), not the page,
// so 'images/food/x.jpg' turned into 'css/images/food/x.jpg' and every photo 404'd (only the gradient showed).
// Resolving against the page first gives the same correct address on Live Server, the live site, or a sub-folder.
export const abs = p => new URL(p, document.baseURI).href;

// Fix inline --img:url(...) values written directly in the HTML (about, deliver-and-earn...).
export function fixInlineImages(root = document) {
  root.querySelectorAll('[style*="--img"]').forEach(el => {
    const v = el.style.getPropertyValue('--img');
    const m = v.match(/url\(\s*(['"]?)(.*?)\1\s*\)/);
    if (m && !/^(https?:|data:|\/\/)/.test(m[2])) el.style.setProperty('--img', `url("${abs(m[2])}")`);
  });
}
