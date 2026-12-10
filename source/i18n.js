/* Langues du site. Le français est la langue d'origine : chaque texte traduit qui manque retombe sur le français.
   Les traductions se trouvent dans lang-ar.js (puis lang-en.js, lang-nl.js). */
const TR = {};
const LANGS = [["fr","Français"],["en","English"],["nl","Nederlands"],["ar","العربية"]];
// un lien mysakina.be/?lang=en ouvre directement le site dans cette langue (et la retient)
let LANG = (() => {
  try{ const u = new URLSearchParams(location.search).get("lang"); if(u && LANGS.some(l => l[0] === u)){ localStorage.setItem("sakina-lang", JSON.stringify(u)); return u; } }catch(e){}
  try{ const v = localStorage.getItem("sakina-lang"); return v ? JSON.parse(v) : "fr"; }catch(e){ return "fr"; }
})();
// tr("clé", "texte français") : la traduction de l'interface, ou le français s'il n'y en a pas encore
const tr = (k, fr) => (LANG !== "fr" && TR[LANG] && TR[LANG].ui && TR[LANG].ui[k] != null) ? TR[LANG].ui[k] : fr;
const isRTL = () => !!(TR[LANG] && TR[LANG].dir === "rtl");
// trf("clé", "texte avec {x}", {x:…}) : comme tr, avec des valeurs à insérer
const trf = (k, fr, v) => tr(k, fr).replace(/\{(\w+)\}/g, (m, x) => v && v[x] != null ? v[x] : m);
// format des dates : en arabe, noms de mois arabes et chiffres occidentaux
const LOC = () => LANG === "ar" ? "ar-u-nu-latn" : LANG === "en" ? "en-GB" : LANG === "nl" ? "nl-BE" : "fr-BE";
