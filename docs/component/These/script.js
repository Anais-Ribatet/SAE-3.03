let templateFile = await fetch("./component/These/template.html");
let template = await templateFile.text();

let These = {};

// Une thèse : son en-tête (titre, verdict) puis son contenu HTML
These.format = function (these, contenu) {
    let html = template;
    html = html.replaceAll("{{code}}", these.code);
    html = html.replace("{{theme}}", these.theme);
    html = html.replace("{{num}}", these.num);
    html = html.replace("{{titre}}", these.titre);
    html = html.replace("{{verdict}}", these.verdict);
    html = html.replace("{{resume}}", these.resume);
    html = html.replace("{{contenu}}", contenu);
    return html;
};

export {These};
