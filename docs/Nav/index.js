import { genericRenderer, htmlToFragment } from "../lib/utils.js";

let template = await (await fetch("./Nav/template.html")).text();
let templateLi = await (await fetch("./Nav/templateLi.html")).text();

let NavView = {
  html: function (theses) {
    let summary = "";
    for (let these of theses) {
      summary += genericRenderer(templateLi, {
        link: `#these-${these.code}`,
        num: these.num,
        title: these.titreNav,
      });
    }
    return genericRenderer(template, { link: "#accueil" })
      .replace('<slot name="summary"></slot>', () => summary);
  },

  dom: function (theses) {
    return htmlToFragment(NavView.html(theses));
  },
};

export { NavView };
