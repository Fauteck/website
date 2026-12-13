---
title: "Wölfe live: Handball im Revier, ohne Suchen auf handball.net"
date: 2026-12-12
tags: [Vibecoding, KI, Ehrenamt]
excerpt: "Eher zufällig stand ich bei einem Spiel der B-Jugend der HSG Wölfe Voreifel in der Halle. Danach wollte ich nur wissen, wann das nächste Spiel ist. Daraus wurde Wölfe live, die Web-App des Vereins für alle Mannschaften im Revier."
thumb: images/woelfe-live/magazin-seite.jpg
thumbAlt: "Die Seite über Wölfe live im Vereinsmagazin mit QR-Code, einem Handy mit der App und meinem Foto"
---

# Wölfe live: Handball im Revier, ohne Suchen auf handball.net

Eigentlich war ich nur als Begleitung da.

Saisoneröffnung der HSG Wölfe Voreifel, der Handball-Spielgemeinschaft rund um Rheinbach. Ein Spiel der B-Jugend. Mein erstes Handballspiel überhaupt.

Das Spiel war fesselnd. Danach wollte ich nur wissen, wann das nächste ist. Und wo. Und wie die Tabelle aussieht.

Das ist ein bisschen ausgeartet.

## Die Quelle, die alles hat

Alle Infos hat handball.net. Jede Staffel, jedes Spiel, bis runter zu den Minis.

Nur ist die Seite für den ganzen Handballbund gebaut. Und tierisch unübersichtlich. Der Spielplan steht hier, die Tabelle dort, das Ergebnis woanders.

Dabei steckt in den Daten viel mehr drin. Tabellenverlauf, Torschützen, Saisonkurve. Man muss es nur rausholen.

![Diagramm der B-Jugend: Tabellenplatz je Spieltag, vom fünften Platz am ersten Spieltag hoch auf Platz eins ab dem sechsten, darunter die Punkte als wachsende Balken](images/woelfe-live/tabellenverlauf.png)

Also habe ich mir mit Claude Code eine eigene Seite gebaut. Alles zu einer Mannschaft auf einer Seite, mit Grafiken und Statistiken. Dazu ein Telegram-Bot, der eine Stunde vor dem Anwurf Bescheid sagt und danach den Endstand schickt.

Erst nur für die B-Jugend. Für mich allein.

## Einfach mal gefragt

Irgendwann dachte ich: Das kann doch nicht nur mir helfen.

Also habe ich Anfang Oktober an die allgemeine Adresse der Wölfe geschrieben. Betreff: „Kleines Geschenk für die Wölfe“. Ob so etwas für mehr Leute nützlich wäre als nur für mich.

Vier Tage später kam die Antwort. Begeistert. Mit einer Liste voller Wünsche.

## Gebaut nach Wünschen

Die Rückmeldungen kamen schnell und waren sehr konkret. Angefangen beim Namen: „Wölfe live“.

Und sie waren super hilfreich. Weil sie von Leuten kamen, die schon mehr als ein Handballspiel gesehen haben. Oder selbst gespielt.

Ich hatte eins gesehen.

Aus einer Mannschaft wurden alle. Herren, Damen, Jugend, Kinder. Das ganze Revier, wie die Wölfe ihr Gebiet nennen.

Seit dem 16. November läuft Wölfe live auf dem Server des Vereins unter app.woelfe-voreifel.de. Und steckt auf der Vereinsseite mit drin. Der Code liegt offen auf GitHub, der Server gehört dem Verein. Fällt mir morgen ein Ziegel auf den Kopf, kann jemand anders weitermachen.

![Der Live-Ticker beim Heimspiel der Ersten gegen HBD Löwen Oberberg: oben der Spielstand 37:21 in der zweiten Halbzeit, darunter die letzten Tore mit Torschützen](images/woelfe-live/live-ticker.png)

## Was drin ist

Alle Spiele vom nächsten Wochenende, sortiert nach Zeit oder nach Halle.

Tabellen und Spielpläne von Herren, Damen, Jugend und Kindern.

Jedes Spiel im Live-Ticker, mit Torschützen und Zeitstrafen.

Statistiken, Kader, Spielberichte.

Dazu Push aufs Handy, der Telegram-Bot und ein Kalender-Abo. Alles ohne Konto. Man öffnet die Seite und weiß Bescheid.

Wer mag, legt sie über das Handysymbol als App auf den Startbildschirm.

![Die Startseite von Wölfe live auf dem Handy: oben das Wolfslogo, darunter die Kacheln Alle, Herren, Damen, Jugend männlich, Jugend weiblich und Kinder](images/woelfe-live/startseite.png)

## Wer hat's erfunden?

So steht es im Vereinsmagazin der Wölfe Voreifel. Eine ganze Seite, mit QR-Code und meinem Foto. Diese Woche auch auf Instagram.

![Die Seite über Wölfe live im Vereinsmagazin: der Schriftzug Wölfe live, ein QR-Code, ein Handy mit der App, die Funktionen als Liste und unten mein Foto mit dem Text Wer hat's erfunden?](images/woelfe-live/magazin-seite.jpg)

Ich habe mich gefreut wie ein Kind.

Kleine Ideen eskalieren halt manchmal. Wenn man eigentlich nur wissen will, wann das nächste Spiel ist.

Steht jetzt in der App.

## Weiterlesen

- [Wölfe live](https://app.woelfe-voreifel.de): die App selbst
- [Die Vorstellung der Wölfe auf Instagram](https://www.instagram.com/p/Dg1-MVbCDl0/?jplx=MTdqcDRzeDhyanp3cQ%3D%3D)
- [Handballteck auf GitHub](https://github.com/Fauteck/handballteck): der Code, öffentlich
