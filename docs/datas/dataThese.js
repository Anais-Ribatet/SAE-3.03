// Modèle : les informations qui changent d'une thèse à l'autre.
// Le texte long de chaque thèse est dans component/These/contenus/<code>.html

let DataThese = {};

const theses = [
    {
        "code": "t1",
        "num": 1,
        "theme": "Énergie · Nouvelle-Aquitaine",
        "titreNav": "La Nouvelle-Aquitaine exporte-t-elle de l'électricité grâce à ses énergies renouvelables ?",
        "titre": "La Nouvelle-Aquitaine exporte-t-elle de l'électricité grâce à ses énergies renouvelables ?",
        "verdict": "Verdict : réfutée.",
        "resume": "La région exporte bien presque chaque année, mais grâce à la combinaison des énergies renouvelables ET non-renouvelables : le renouvelable seul couvre 23 à 41 % de sa consommation."
    },
    {
        "code": "t2",
        "num": 2,
        "theme": "Énergie · Nouvelle-Aquitaine",
        "titreNav": "En Nouvelle-Aquitaine, consomme-t-on plus d'électricité en hiver qu'en été ?",
        "titre": "En Nouvelle-Aquitaine, consomme-t-on plus d'électricité en hiver qu'en été ?",
        "verdict": "Verdict : confirmée.",
        "resume": "Chaque année depuis 2020, la région consomme environ 40 à 50 % d'électricité de plus en hiver qu'en été."
    },
    {
        "code": "t3",
        "num": 3,
        "theme": "Énergie · Nouvelle-Aquitaine",
        "titreNav": "Plus il fait froid, plus la consommation d'électricité de la région augmente-t-elle ?",
        "titre": "Plus il fait froid, plus la consommation d'électricité de la région augmente-t-elle ?",
        "verdict": "Verdict : confirmée, avec une nuance.",
        "resume": "De 2023 à 2025, la consommation grimpe nettement quand la température baisse, mais la température n'explique qu'environ la moitié des variations."
    },
    {
        "code": "t4",
        "num": 4,
        "theme": "Énergie · Nouvelle-Aquitaine",
        "titreNav": "La production d'électricité s'est-elle effondrée en 2022 ?",
        "titre": "La production d'électricité de la Nouvelle-Aquitaine s'est-elle effondrée en 2022 ?",
        "verdict": "Verdict : Nuancée",
        "resume": "La production chute d'environ 30 % cette année-là, mais elle remonte dès 2023."
    },
    {
        "code": "t5",
        "num": 5,
        "theme": "Énergie · Nouvelle-Aquitaine",
        "titreNav": "La production solaire a-t-elle explosé en Nouvelle-Aquitaine depuis dix ans ?",
        "titre": "La production solaire a-t-elle explosé en Nouvelle-Aquitaine depuis dix ans ?",
        "verdict": "Verdict : confirmée.",
        "resume": "La production solaire est multipliée par 4 entre 2015 et 2025, au rythme des installations de panneaux."
    }
];

DataThese.requestTheses = function () {
    return theses;
};

DataThese.requestContenu = async function (code) {
    let answer = await fetch(`./component/These/contenus/${code}.html`);
    if (!answer.ok) throw new Error(`Contenu de la thèse ${code} introuvable`);
    return await answer.text();
};

export {DataThese};
