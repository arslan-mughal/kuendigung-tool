import "dotenv/config";
import { readFileSync } from "node:fs";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set — add your Neon connection string to .env.");
  process.exit(1);
}

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const posts = [
  {
    slug: "arbeitszeugnis-nach-kuendigung",
    title: "Arbeitszeugnis nach der Kündigung: Anspruch, Fristen und Zeugnissprache",
    metaDescription:
      "Anspruch auf Arbeitszeugnis nach Kündigung: einfaches vs. qualifiziertes Zeugnis, Fristen, und wie Sie versteckte Formulierungen in der Zeugnissprache erkennen.",
    contentMarkdown: `Wer kündigt, hat praktisch automatisch eine zweite Frage im Kopf: Wie komme ich an ein gutes Arbeitszeugnis? Der Anspruch darauf ist gesetzlich klar geregelt — die Tücken liegen im Detail.

## Ihr Anspruch nach § 109 GewO

Jeder Arbeitnehmer hat bei Beendigung des Arbeitsverhältnisses Anspruch auf ein schriftliches Zeugnis. Es gibt zwei Stufen:

- **Einfaches Zeugnis**: nennt nur Art und Dauer der Tätigkeit.
- **Qualifiziertes Zeugnis**: bewertet zusätzlich Leistung und Verhalten.

Das qualifizierte Zeugnis bekommen Sie nicht automatisch — Sie müssen es ausdrücklich verlangen. Fordern Sie es am besten direkt in Ihrem Kündigungsschreiben an, das nimmt unser Generator als Option bereits mit auf.

## "Wohlwollend, aber wahr"

Ein Zeugnis muss Ihrem beruflichen Fortkommen nicht im Weg stehen — es muss wohlwollend formuliert sein. Gleichzeitig darf es nicht schlicht unwahr sein. Dieser Balanceakt hat über Jahrzehnte eine eigene Zeugnissprache hervorgebracht.

## Die Zeugnissprache: eine informelle Notenskala

Bestimmte Formulierungen haben sich als Code für Schulnoten etabliert — rechtlich nicht verbindlich, in der Praxis aber weit verbreitet:

- "stets zu unserer vollsten Zufriedenheit" — sehr gut
- "zu unserer vollen Zufriedenheit" — gut
- "zu unserer Zufriedenheit" — befriedigend
- "im Großen und Ganzen zu unserer Zufriedenheit" — ausreichend

Lesen Sie Ihr Zeugnis also nicht nur auf offensichtlich negative Sätze, sondern auch auf unauffällig gedämpfte Formulierungen.

## Bis wann können Sie Ihr Zeugnis verlangen?

Der Anspruch verjährt zwar erst nach der regulären dreijährigen Verjährungsfrist, kann aber durch kürzere Ausschlussfristen in Ihrem Arbeits- oder Tarifvertrag deutlich früher verfallen — oft schon nach drei Monaten. Fordern Sie Ihr Zeugnis daher zeitnah nach dem Ende des Arbeitsverhältnisses an, nicht erst Monate später.`,
    published: true,
  },
  {
    slug: "resturlaub-bei-kuendigung",
    title: "Resturlaub bei Kündigung: Wie viele Tage stehen Ihnen zu?",
    metaDescription:
      "Resturlaub bei Kündigung berechnen: Zwölftelung, Auszahlung statt Freistellung, gesetzlicher Mindesturlaub und wann Urlaubstage tatsächlich verfallen.",
    contentMarkdown: `Neben dem Kündigungstermin ist der Resturlaub die zweite große Rechenaufgabe beim Jobwechsel. Die Regeln sind einfacher als ihr Ruf — mit einer wichtigen Ausnahme, die viele Arbeitgeber selbst nicht kennen.

## Wie viele Urlaubstage stehen Ihnen zu?

Der gesetzliche Mindesturlaub liegt bei 24 Werktagen (Basis: 6-Tage-Woche), was bei der heute üblichen 5-Tage-Woche 20 Arbeitstagen entspricht. Die meisten Arbeits- und Tarifverträge sehen mehr vor — 28 bis 30 Tage sind üblich.

## Die Zwölftelung: Kündigung in der ersten oder zweiten Jahreshälfte

Wie viel von Ihrem Jahresurlaub Ihnen zusteht, hängt vom Zeitpunkt Ihres Ausscheidens ab:

- **Ausscheiden bis zum 30. Juni**: Sie haben nur Anspruch auf ein Zwölftel Ihres Jahresurlaubs pro vollem Monat der Betriebszugehörigkeit in diesem Jahr (Teilurlaubsanspruch nach § 5 BUrlG).
- **Ausscheiden nach dem 30. Juni**: Ihnen steht der volle Jahresurlaubsanspruch zu — vorausgesetzt, Sie waren zu diesem Zeitpunkt bereits länger als sechs Monate im Betrieb (Wartezeit, § 4 BUrlG).

## Auszahlung statt Nehmen: die Urlaubsabgeltung

Können Sie Ihren Resturlaub wegen der Beendigung des Arbeitsverhältnisses nicht mehr nehmen, muss er nach § 7 Abs. 4 BUrlG finanziell abgegolten werden. Häufiger in der Praxis: Der Arbeitgeber stellt Sie während der Kündigungsfrist unwiderruflich frei und rechnet den Resturlaub auf diese Freistellung an — nur eine *unwiderrufliche* Freistellung zählt dafür, das lohnt sich im Kündigungsschreiben oder im Aufhebungsvertrag ausdrücklich zu vereinbaren.

## Der Punkt, den viele übersehen: Urlaub verfällt nicht automatisch

Lange Zeit galt: nicht genommener Urlaub verfällt zum Jahresende bzw. zum 31. März des Folgejahres. Nach aktueller Rechtsprechung von EuGH und Bundesarbeitsgericht gilt das nur noch, wenn der Arbeitgeber Sie **rechtzeitig und konkret** auf Ihren verbleibenden Urlaubsanspruch und die drohende Verfallsfrist hingewiesen und Sie zur Urlaubsnahme aufgefordert hat. Ist das nicht geschehen, verfällt Ihr Urlaub möglicherweise gar nicht — auch nicht bei einer Kündigung. Prüfen Sie also nach, ob ein solcher Hinweis tatsächlich erfolgt ist, bevor Sie sich mit einem "der Urlaub ist doch eh weg" abfinden.`,
    published: true,
  },
  {
    slug: "kuendigungsfrist-kleinbetrieb",
    title: "Kündigungsfrist im Kleinbetrieb: Was wirklich anders ist",
    metaDescription:
      "Kündigungsfrist im Kleinbetrieb: Was § 622 Abs. 5 BGB wirklich regelt — und warum das oft mit dem fehlenden Kündigungsschutz verwechselt wird.",
    contentMarkdown: `"Kündigungsfrist Kleinbetrieb" ist einer der meistgesuchten Begriffe rund um das Thema Kündigung — und einer der am häufigsten missverstandenen. Die meisten, die danach suchen, meinen eigentlich etwas anderes als die Frist selbst.

## Die tatsächliche Sonderregel: § 622 Abs. 5 BGB

In Betrieben mit in der Regel nicht mehr als 20 Arbeitnehmern (Auszubildende zählen nicht mit) kann im Arbeitsvertrag eine Kündigungsfrist von mindestens 4 Wochen vereinbart werden — **ohne** Bindung an den 15. oder das Monatsende. Das heißt: eine Kündigung "auf den Tag genau" 4 Wochen später ist möglich, statt zum nächsten 15. oder Monatsende warten zu müssen.

Wichtig: Das gilt nur, wenn Ihr Arbeitsvertrag diese Klausel **ausdrücklich** enthält. Ohne eine solche Vereinbarung gilt auch im Kleinbetrieb ganz normal die gesetzliche Grundfrist aus § 622 Abs. 1 BGB — 4 Wochen zum 15. oder Monatsende, wie in unserem Kündigungsfristrechner.

## Was die meisten eigentlich meinen: der fehlende Kündigungsschutz

Der wirklich große Unterschied im Kleinbetrieb betrifft nicht die Frist, sondern den Kündigungsschutz. Das Kündigungsschutzgesetz (KSchG) gilt erst in Betrieben mit in der Regel mehr als 10 Arbeitnehmern (§ 23 KSchG). In kleineren Betrieben kann der Arbeitgeber leichter kündigen — ohne die im KSchG vorgeschriebene Sozialauswahl und ohne einen der im Gesetz genannten Kündigungsgründe nachweisen zu müssen. Eine Kündigung kann dort trotzdem sittenwidrig oder treuwidrig und damit unwirksam sein, aber die Hürde liegt deutlich niedriger als in größeren Betrieben.

## Zwei verschiedene Fragen, zwei verschiedene Antworten

- **"Wie lange ist meine Frist im Kleinbetrieb?"** → In der Regel unverändert 4 Wochen zum 15./Monatsende, außer Ihr Vertrag regelt die 4-Wochen-Sonderklausel ausdrücklich.
- **"Kann mir im Kleinbetrieb leichter gekündigt werden?"** → Ja, mangels Kündigungsschutzgesetz — das ist ein komplett separates Thema von der Kündigungsfrist.

Prüfen Sie also zunächst, welche der beiden Fragen für Ihre Situation eigentlich relevant ist, bevor Sie sich auf eine vermeintlich kürzere Frist verlassen.`,
    published: true,
  },
  {
    slug: "gewerbemietvertrag-kuendigungsfrist",
    title: "Gewerbemietvertrag Kündigungsfrist: Fristen & Beispiele 2026",
    metaDescription:
      "Gewerbemietvertrag Kündigungsfrist nach § 580a BGB: 3. Werktag, Quartalsende, Beispiele mit Datum, Textform-Regeln und Sonderfälle. Mit Rechner.",
    // Langer Artikel: liegt als Markdown-Datei vor und lässt sich dort bearbeiten.
    contentMarkdown: readFileSync(
      new URL("./posts/gewerbemietvertrag-kuendigungsfrist.md", import.meta.url),
      "utf8"
    ),
    published: true,
  },
];

for (const post of posts) {
  await prisma.blogPost.upsert({
    where: { slug: post.slug },
    create: post,
    update: post,
  });
  console.log(`Seeded: ${post.slug}`);
}

await prisma.$disconnect();
console.log(`Done — ${posts.length} blog posts seeded.`);
