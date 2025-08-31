import {imagesForServices} from "~/data/imagesForServices.js";
import {detailsForServices} from "~/data/detailsForServices.js";

export const services = {
    umzug: {
        name: "Umzug",
        deliverables: [
            "Folieren",
            "Verpacken",
            "Montage",
            "Auf- und Abbau"
        ],
        infoHeading: "Ihr Umzug in sicheren Händen",
        infoParagraph: "Wir übernehmen die komplette Organisation und Durchführung Ihres Umzugs – von der Verpackung über den sicheren Transport bis hin zum Aufbau in Ihrem neuen Zuhause.",
        images: imagesForServices["umzug"],
        details: detailsForServices["umzug"]
    },
    entruempelung: {
        name: "Entrümpelung",
        deliverables: [
            "Keller & Dachboden",
            "Wohnungsauflösung",
            "Sperrmüll-Entsorgung",
            "Diskrete Abwicklung"
        ],
        infoHeading: "Schnelle & zuverlässige Entrümpelung",
        infoParagraph: "Ob Keller, Dachboden oder komplette Wohnung – wir schaffen Platz und entsorgen fachgerecht. Auf Wunsch auch diskret und unkompliziert.",
        images: imagesForServices["entruempelung"],
        details: detailsForServices["entruempelung"]
    },
    bueroumzug: {
        name: "Büroumzug",
        deliverables: [
            "Planung & Organisation",
            "Transport von IT & Akten",
            "Möbel- und Arbeitsplatzaufbau",
            "Schnelle Wiederaufnahme der Arbeit"
        ],
        infoHeading: "Effiziente Büroumzüge für Unternehmen",
        infoParagraph: "Damit Ihr Geschäftsbetrieb nicht stillsteht: Wir kümmern uns um einen reibungslosen Büroumzug inklusive IT-Transport und Möbelaufbau.",
        images: imagesForServices["bueroumzug"],
        details: detailsForServices["bueroumzug"]
    },
    moebelmontage: {
        name: "Möbelmontage",
        deliverables: [
            "Ab- und Aufbau",
            "Küchenmontage",
            "Schrank- & Regalsysteme",
            "Fachgerechte Befestigung"
        ],
        infoHeading: "Fachgerechte Möbelmontage",
        infoParagraph: "Von der Küche bis zum Schrank – wir übernehmen den sicheren Auf- und Abbau Ihrer Möbel und sorgen für eine stabile Befestigung.",
        images: imagesForServices["moebelmontage"],
        details: detailsForServices["moebelmontage"]
    },
    transport: {
        name: "Transport",
        deliverables: [
            "Einzelne Möbelstücke",
            "Kleintransporte",
            "Sicherer Möbel- & Gerätetransport",
            "Flexible Terminabstimmung"
        ],
        infoHeading: "Zuverlässige Transporte aller Art",
        infoParagraph: "Wir transportieren Ihre Möbel, Geräte oder Einzelstücke sicher und termingerecht – flexibel nach Ihren Wünschen.",
        images: imagesForServices["transport"],
        details: detailsForServices["transport"]
    },
    einlagerung: {
        name: "Einlagerung",
        deliverables: [
            "Sichere Lagerboxen",
            "Kurz- & Langzeitlagerung",
            "Trocken & klimatisiert",
            "Flexible Zugriffszeiten"
        ],
        infoHeading: "Sichere Einlagerung für Ihr Hab und Gut",
        infoParagraph: "Ob kurz- oder langfristig: Unsere klimatisierten Lagerboxen bieten die optimale Lösung, wenn Sie Möbel oder persönliche Gegenstände sicher verstauen möchten.",
        images: imagesForServices["einlagerung"],
        details: detailsForServices["einlagerung"]
    }
};
