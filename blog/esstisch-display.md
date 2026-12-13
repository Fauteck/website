---
title: "Das Display am Esstisch"
date: 2026-12-13
tags: [Vibecoding, KI, Smart Home, Home Assistant, Maker]
excerpt: "Am Esstisch wollten wir Licht, Rollo und Heizung bedienen, ohne das Handy zu suchen. Also habe ich ein 4-Zoll-Touchpanel für rund 25 Euro mit eigener ESPHome-Firmware bespielt. Mit drei Seiten, im Stil von Todoteck und mit Rückfrage bei allem, was ein Tor oder eine Tür bewegt."
---

# Das Display am Esstisch

<!-- TODO Niklas: Titelbild fehlt, deshalb im Frontmatter noch kein thumb/thumbAlt. Nach dem Foto ergänzen: thumb: images/esstisch-display/display-am-tisch.jpg und thumbAlt. -->

<!-- TODO Niklas: Entwurf. Nicht veröffentlichen, bevor Fotos, Fakten und Ton geprüft sind. Offene Punkte stehen als Kommentare im Text und im PR. -->

Am Esstisch sitzt man, und das Handy liegt irgendwo anders.

Licht dimmen, Rollo runter, Heizung ein halbes Grad hoch. Alles geht in Home Assistant. Nur eben mit Handy. Oder per Sprache, wenn sie gerade will.

Ich wollte etwas Festes. Ein Display, das da steht und kann, was man am Tisch braucht. Nicht mehr.

<!-- TODO Niklas: Anlass in eigenen Worten ergänzen (wer sucht am Tisch das Handy? Wie läuft es bisher?). Das steht so nicht in Repo oder Wiki. -->

## Das Board

Ein Guition ESP32-4848S040. Vier Zoll, 480 × 480 Pixel, Touch, ESP32-S3 mit 8 MB PSRAM. Ohne Gehäuse und ohne Relais, nur das Panel.

Gekostet hat es etwa 25 Euro, bestellt bei AliExpress.

<!-- TODO Niklas: Preis und Händler prüfen (Wiki: "AliExpress ca. 25 €"). Ob der Händler genannt werden soll, entscheidest du. -->

Es gibt fertige Firmware dafür. EspControl zum Beispiel ist in zwanzig Minuten eingerichtet. Das Problem: Es kann nur eine Akzentfarbe.

Und ich wollte, dass das Display aussieht wie Todoteck. Gleiche Farben, gleiche Schrift (Inter), gleiche Icons, gleicher Kachelaufbau.

Also: eigene Firmware.

## ESPHome mit LVGL

Gebaut habe ich sie mit Claude Code, in ESPHome mit LVGL. Eine einzige YAML-Datei, gut 1.100 Zeilen. Panel und Touch sind darin als Display und Touchscreen eingerichtet, die Oberfläche als LVGL-Seiten.

Die Farben kommen aus der dunklen Display-Palette von Todoteck. Einen hellen Modus gibt es nicht. Das Ding steht abends am Tisch, da soll nichts blenden. Zwischen 22 und 6 Uhr läuft es mit 35 Prozent Helligkeit.

Nach zwei Minuten ohne Berührung geht das Licht aus und die Seite springt zurück auf die erste. Die erste Berührung weckt es nur auf und löst nichts aus. Sonst schaltet man im Vorbeigehen versehentlich das Licht.

## Drei Seiten

**Jetzt** ist die Übersicht. Drei Szenen (Normal, Gemütlich, Hell), die Lichter von Küche, Esstisch und Wohnzimmer einzeln, das Rollo im Wohnzimmer, die Heizung im Wohnzimmer mit Minus und Plus in halben Grad. Und eine Kachel, die den Sauger zum Esstisch schickt.

**Tore** ist für Carport, Garage und Kellertür. Haustür und Gartentür zeigt es nur an. Aufschließen lässt sich die Haustür vom Display aus nicht, die Kellertür nur auf, nie die Falle.

**Saugen** ist für den Roborock im Erdgeschoss. Räume antippen, Start, Pause, zurück zur Station.

Oben in der Kopfzeile stehen Uhrzeit und Außentemperatur. Dazu Hinweise, aber nur, wenn sie stimmen: Wäsche fertig, Tor offen, Fenster offen, Alarm scharf. Sonst steht da das Datum.

<!-- TODO Niklas: Foto/Screenshot nötig: das Display auf dem Tisch mit der Seite "Jetzt" (Hochformat egal, Panel ist quadratisch). Dateiname images/esstisch-display/display-am-tisch.jpg plus WebP-Variante. Bitte ohne erkennbare Privatsphäre im Hintergrund. -->

<!-- TODO Niklas: Optional ein Bild der Seiten "Tore" und "Saugen". Dann die Bilder als Galerie (mehrere Bildzeilen ohne Leerzeile). -->

## Was wirklich auf die Kacheln kam

Ich habe nicht alles draufgepackt, was Home Assistant kann. Die Auswahl haben wir gemeinsam mit Aylin getroffen.

Drauf: das, was man am Tisch wirklich macht.

Bewusst nicht drauf: Kinder-Disco, Weihnachtsmusik, Gartenlichter, der zweite Sauger.

Alles, was etwas bewegt, fragt vorher nach. Tore, Schloss und Sauger. Ein Fehlgriff mit dem Finger öffnet dann nicht die Garage.

<!-- TODO Niklas: Bitte prüfen, ob Aylin hier so genannt werden soll (Wiki: "Kachelauswahl mit Aylin abgestimmt"). Und ob die Tore/Kellertür-Details öffentlich bleiben sollen. Notfalls auf "Tore und Türen" kürzen. -->

## Die Fallen

Ein paar Sachen hätte ich vorher gern gewusst.

Der Touch stand um 180 Grad verdreht zum Bild. Die Lösung steht in der Config (beide Achsen spiegeln), gefunden habe ich sie am Gerät. Aus der Doku wäre ich nicht draufgekommen.

Der USB-Anschluss hängt an einem CH340, nicht am USB-Seriell-JTAG. Der Logger muss also auf UART0. Und der CH340 schafft 921.600 Baud nicht, 460.800 geht.

Beim Mitlesen des Logs über USB setzt sich das Gerät zurück. Das hat bei der Einrichtung in Home Assistant für „keine Verbindung“ gesorgt. Über WLAN mitlesen geht ohne Neustart.

Die Kacheln zeigten anfangs nur einen Strich statt Zuständen. Binäre Sensoren aus Home Assistant melden ihren Anfangszustand nicht von selbst. Man muss es ihnen sagen.

Und ESP-IDF baut nicht aus Git Bash. Aus PowerShell geht es.

Dazu ein Schalter, den man in Home Assistant einmal umlegen muss: Das Gerät darf Aktionen ausführen. Ohne den Haken zeigt das Display brav alles an und tut nichts.

<!-- TODO Niklas: Zu lang/zu technisch? Hier ggf. auf zwei bis drei Fallen kürzen. -->

## Und jetzt?

Die Werks-Firmware habe ich vorher gesichert. Zurück geht es also jederzeit. Updates gehen per WLAN, ohne Kabel.

Zwei Dinge sind noch offen. Der Aufruf für den Carport zählt in Home Assistant vermutlich als Automation und hat dort eine Sperre. Beim ersten echten Öffnen schaue ich, ob das klappt. Und die Garage war am Tag des Flashens nicht erreichbar.

<!-- TODO Niklas: Stand prüfen. Haben Carport und Garage inzwischen geklappt? Dann diesen Absatz umschreiben oder streichen. -->

Der Ständer fehlt auch noch. Kandidaten zum Drucken gibt es genug.

<!-- TODO Niklas: Stimmt das noch (Ständer gedruckt)? Wenn ja: Foto vom Druck und Satz anpassen. -->

Das Display steht trotzdem schon.

<!-- TODO Niklas: Schluss ist ein Vorschlag. Gern überschreiben, kein Wiki-Beleg für den Satz. -->
