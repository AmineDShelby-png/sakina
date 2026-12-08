/* Langues du site. Le français est la langue d'origine : chaque texte traduit qui manque retombe sur le français.
   Les traductions se trouvent dans lang-ar.js (puis lang-en.js, lang-nl.js). */
const TR = {};
const LANGS = [["fr","Français"],["ar","العربية"]];
let LANG = (() => { try{ const v = localStorage.getItem("sakina-lang"); return v ? JSON.parse(v) : "fr"; }catch(e){ return "fr"; } })();
// tr("clé", "texte français") : la traduction de l'interface, ou le français s'il n'y en a pas encore
const tr = (k, fr) => (LANG !== "fr" && TR[LANG] && TR[LANG].ui && TR[LANG].ui[k] != null) ? TR[LANG].ui[k] : fr;
const isRTL = () => !!(TR[LANG] && TR[LANG].dir === "rtl");
