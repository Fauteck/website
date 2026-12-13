---
title: "Das Haus im Dashboard"
date: 2026-12-13
tags: [Vibecoding, KI, Smart Home, Home Assistant, Dashboard]
excerpt: "In meinem Home-Assistant-Dashboard steht ein kleines Haus. Es zeigt, welche Türen zu sind, wo Licht brennt und wie das Wetter vor der Tür ist. Gezeichnet ist es von Hand, in vier Ansichten, und der Code dahinter wohnt in Todoteck."
---

# Das Haus im Dashboard

<!-- TODO Niklas: Titelbild fehlt, deshalb im Frontmatter noch kein thumb/thumbAlt. Nach dem Screenshot ergänzen: thumb: images/hausgrafik/ueber-eck.jpg und thumbAlt. -->

<!-- TODO Niklas: Entwurf. Nicht veröffentlichen, bevor Screenshots, Fakten und Ton geprüft sind. Offene Punkte stehen als Kommentare im Text und im PR. -->

Wenn ich wissen will, ob zu Hause alles zu ist, schaue ich nicht in eine Liste. Ich schaue auf das Haus.

Ein kleines Haus im Dashboard von Home Assistant. Türen verriegelt oder offen. Fenster gekippt. Licht an, wo Licht an ist. Davor der Himmel, so wie er gerade draußen ist.

<!-- TODO Niklas: Screenshot nötig: Hausgrafik in der Ansicht „Über Eck“, am besten abends mit Licht und Dämmerung. Datei images/hausgrafik/ueber-eck.jpg plus WebP. Bitte vorher prüfen, dass nichts Privates erkennbar ist (Adresse, Namen im Dashboard, Kennzeichen). -->

## Warum eine Grafik

Home Assistant hat Listen, Kacheln, Kontaktsensoren. Alles da. Nur muss man die Zustände dann lesen.

Ein Haus liest man nicht. Man sieht es.

Gemalt habe ich das Haus nicht, ich habe es mit Claude Code gebaut. Als SVG, das sich aus den Zuständen in Home Assistant selbst zeichnet.

<!-- TODO Niklas: Anlass ergänzen. Was war der Auslöser, warum nicht die Standardkarten? Steht nicht im Wiki. -->

## Vier Ansichten, eine Bühne

Man kann das Haus von vier Seiten ansehen. Über Eck, von der Haustür, vom Garten und von der Straße. Umgeschaltet wird mit vier Chips unter dem Bild.

Alle vier stehen auf derselben Bühne. Feste Fläche, doppelt so breit wie hoch. Beim Umschalten springt die Karte nicht, die neue Ansicht blendet kurz ein. Die Ansicht „Über Eck“ ist eine isometrische Darstellung derselben Fassaden. Ein eigenes Weltmodell für sie gibt es nicht mehr. Das war vorher anders, mit der Draufsicht im Garten waren es sogar drei.

<!-- TODO Niklas: Screenshots der anderen drei Ansichten (Haustür, Garten, Straße) als Galerie. Mehrere Bildzeilen ohne Leerzeile, dann entsteht ein Raster. Dateien images/hausgrafik/haustuer.jpg, garten.jpg, strasse.jpg plus WebP. -->

## Was man sieht

Türen sind verriegelt, entriegelt (dann mit Schloss-Symbol) oder offen, mit Spalt und Flügel. Gartentür und Kellertür lesen echte Kontaktsensoren.

Fenster stehen gekippt, wenn sie gekippt sind.

Der Himmel wird dunkler, wenn die Sonne tief steht. Der Mond hat die Phase von heute. Bei Schnee schneit es auf dem Bild, bei Nebel ist es diesig. Das Wetter kommt aus einer Wetterstation in Home Assistant.

Licht gibt es als Schein am Fenster und als Fleck auf dem Boden. Im Garten sind die einzelnen Lichter eigene Punkte: Kirschbaum, Olivenbaum, die Ketten am Vordach. Und ein Balkonkraftwerk auf der Garage mit Leistung und Ladestand des Speichers.

Tippt man eine Stelle an, geht der Dialog der Entität auf. Die Statuszeile darunter nennt Garage, Carport, Fenster und Post und ist verlinkt.

<!-- TODO Niklas: Stimmt die Liste so, wie sie heute im Dashboard läuft (Stand Wiki 05.12.)? Garten-Details (Pool, Brunnen, Mäher) bewusst weggelassen, bitte entscheiden, ob rein. -->

## Eine Quelle, zwei Orte

Der Zeichencode steht nicht in Home Assistant, sondern in Todoteck. Dort liegen reine Funktionen: Zustände rein, Grafik raus. Todoteck rendert sie in der eigenen App. Ein Generator macht daraus Vorlagen für Home Assistant.

Das war die Entscheidung vom Oktober. Eine Quelle, kein Kopieren von Hand. Wer in Home Assistant an der Grafik schraubt, wird beim nächsten Einspielen überschrieben.

Seit Anfang Dezember steckt der Zeichencode in einer einzigen Datei, die Home Assistant als Ressource lädt. Die Vorlagen in den Karten rufen nur noch diese Bibliothek auf. Die Version der Datei ist ein Hash über ihren Inhalt. Ohne die neue Version in der Adresse liefert Home Assistant den Browsern bis zu 31 Tage die alte aus.

Gemessen habe ich auch. In 83 Sekunden baute sich das SVG kein einziges Mal neu auf, eine Zeichnung braucht unter zwei Millisekunden.

<!-- TODO Niklas: Zu technisch für den Blog? Absatz mit Hash und Cache ggf. streichen. -->

## Die Fallen

Zwei Fallen gab es.

button-card setzt den Bereich im Raster jedes Feldes fest auf den Feldnamen. Ein eigenes `grid-area` wirkt nicht. Fehlt ein Bereich mit genau dem Namen, legt der Browser eigene Spalten an. Plötzlich war die Karte zweispaltig und die Chips verschwunden.

Und: Verschachtelte Karten wertet button-card im Kontext der Elternkarte aus. Der Chip kannte seine Entität nicht, und kein Chip sah aktiv aus.

<!-- TODO Niklas: Das Wiki nennt die Fallen vom 18.10. Wie viel Zeit sie gekostet haben, steht dort nicht. -->

## Auf dem PC zu groß

Eine Sache ist mir erst am Monitor aufgefallen. Am PC lief die Grafik über die volle Kartenbreite und wurde zwischen 781 und 879 Pixel hoch, je nach Etage.

Seit dem 10. Dezember ist sie auf 420 Pixel Höhe begrenzt, zentriert, auf allen Etagen gleich. Am Handy bleibt alles, wie es war.

Erdgeschoss, Obergeschoss und Dachgeschoss haben eigene Grafiken im selben Stil.

Und es gab eine Lampe, die kurz aus der Grafik flog und mit neuer Kennung wieder zurückkam. Zwei Commits raus, einer rein.

<!-- TODO Niklas: Letzter Absatz ist eine Randnotiz aus der Git-Historie (Gästezimmer-Lampe). Streichen, wenn sie nichts erzählt. -->

## Noch offen

Ein Screenshot-Dienst ist in Home Assistant nicht installiert. Das Bild selbst konnte ich deshalb nicht automatisch prüfen.

<!-- TODO Niklas: Faktencheck. Wiki sagt „Das Bild selbst: nicht geprüft“ (Stand 05.12.). Ob ihr es inzwischen am Wandtablet und Handy gesehen habt (Aufgabe vom 08.12.), ist offen. Satz anpassen. -->

Ein Zuhause-Cockpit in Todoteck gibt es nicht. Die Hausgrafik läuft nur in Home Assistant. Schlösser und Fenster wären dort eine neue Art von Daten in einer App, die von außen erreichbar ist. Deshalb gibt es das nicht.

Das Haus bleibt also, wo es ist.

<!-- TODO Niklas: Schluss ist ein Vorschlag, kein Wiki-Beleg. Gern überschreiben. -->
