let templateFile = await fetch("./component/NavBar/template.html");
let template = await templateFile.text();
let templateFile2 = await fetch("./component/NavBar/templateLi.html");
let template2 = await templateFile2.text();

let NavBar = {};

// Un élément du sommaire (un lien par thèse)
NavBar.formatOne = function (link, num, title) {
    let html = template2;
    html = html.replaceAll("{{link}}", link);
    html = html.replaceAll("{{num}}", num);
    html = html.replaceAll("{{title}}", title);
    return html;
};

// La barre de navigation complète
NavBar.format = function (theses) {
    let html = template;
    let liste = "";
    for (let these of theses) {
        liste += NavBar.formatOne("#these-" + these.code, these.num, these.titreNav);
    }
    html = html.replace("{{link}}", "#accueil");
    html = html.replace("{{summary}}", liste);
    return html;
};

export {NavBar};
