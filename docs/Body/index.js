import { genericRenderer, htmlToFragment } from "../lib/utils.js";

let template = await (await fetch("./Body/template.html")).text();

let BodyView = {
  html: function (these) {
    return genericRenderer(template, these);
  },

  // Le contenu est du HTML : on le place dans le <slot>, pas dans un {{...}} (qui l'échapperait).
  dom: function (these, contenu) {
    let fragment = htmlToFragment(BodyView.html(these));
    fragment.querySelector('slot[name="contenu"]').replaceWith(htmlToFragment(contenu));
    return fragment;
  },
};

export { BodyView };
