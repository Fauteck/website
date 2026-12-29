---
title: "Der Engpass war ich"
date: 2026-12-29
tags: [Vibecoding, KI, Karriere]
excerpt: "Ich habe Claude gefragt, wie gut ich für das KI-Jahr 2027 aufgestellt bin. Die Infrastruktur steht schon. Ein Hinweis aus einem Artikel hat gezeigt, wo noch Luft ist, und am selben Vormittag habe ich sie ausbauen lassen."
thumb: images/der-engpass-war-ich/drei-klassen.jpg
thumbAlt: "Drei Klassen: was Claude allein macht, was am Ende mein OK braucht und was ich einzeln entscheide"
---

# Der Engpass war ich

Elad Gil hat [in „AI 10X in 2027“ aufgeschrieben](https://blog.eladgil.com/p/ai-10x-in-2027), wie er sich KI im Jahr 2027 vorstellt. Aus dem Chatbot als Praktikant werden Teams von Agenten, die man wie Abteilungen hoch- und runterfährt.

Er schreibt selbst dazu, dass vieles davon falsch sein wird.

Ich hab den Text Claude gegeben und gefragt: Wie gut bin ich dafür aufgestellt?

## Was schon da ist

In den letzten Monaten ist einiges entstanden.

Ein Wiki mit über 300 Seiten. Die KI liest dort nach, bevor sie anfängt, und schreibt zurück, was sie gelernt hat.

Todoteck, meine eigene Aufgaben-App. Sie hat eine Schnittstelle, über die die KI Aufgaben und Wiki-Seiten lesen und ändern kann.

Zwölf GitHub-Repositories. In jedem steht eine Datei mit Regeln für die KI.

Eine Kette fürs Ausrollen: Nach einem Build meldet GitHub an Home Assistant, und Home Assistant sagt Komodo Bescheid, meinem Werkzeug für die Docker-Container. Komodo spielt die neue Version auf den Server.

Und Tecki, eine Figur auf meinem Desktop. Sie sagt Bescheid, wenn die KI fertig ist oder mich braucht.

Das ist schon ziemlich krasse Infrastruktur für KI.

## Wo noch Luft war

Die Antwort von Claude: Beim Werkzeug bist du weit. Bei der Arbeitsweise ist für das kommende Jahr noch Luft. Vor allem bei den Regeln, was die KI allein darf. Wenn mehrere Agenten und Sitzungen parallel liefen, haben alle auf mein OK gewartet. Der Engpass war ich.

## Drei Klassen statt ein OK je Änderung

Also habe ich es nach der Lektüre umbauen lassen. Claude fragt jetzt nur noch, wenn es wirklich nötig ist. Zum Beispiel, bevor etwas gelöscht wird oder nach außen geht.

Berechtigungsklasse A macht Claude ohne mich. Lesen, prüfen, im eigenen Branch arbeiten, einen Entwurf vorlegen.

Klasse B braucht ein OK am Ende. Mergen, veröffentlichen, ausrollen.

Klasse C frage ich einzeln ab. Löschen, Server, alles, was nach außen geht.

![Abschnitt Freigabe-Klassen in einer CLAUDE.md, drei Klassen A, B und C](images/der-engpass-war-ich/freigabe-klassen.jpg)

## Die erste Runde

Sieben offene Updates lagen in drei Repos.

Claude hat sie geprüft und mir eine Tabelle hingelegt. Sechs sind drin.

Eins blieb bewusst liegen. Ein großer Versionssprung bei der Fotoverwaltung. Das entscheide ich nicht nebenbei.

Früher wären das sieben Freigaben gewesen. Diesmal waren es zwei.

## Seit Heiligabend auch nachts

Eine geplante Aufgabe prüft seitdem jede Nacht alle zwölf Repos. Auch die offenen Updates für meine Docker-Container.

Morgens liegt eine Liste da. Entscheiden tu weiter ich.

Der Engpass bin ich immer noch. Aber nur noch da, wo ich es sein will.

## Weiterlesen

- [Ein Wiki nur für die KI](https://niklasfauteck.de/blog/#wiki-fuer-die-ki): woher das Gedächtnis kommt
- [Todoteck: API, MCP und der Alltag](https://niklasfauteck.de/blog/#todoteck-mcp): die Schnittstelle, über die Claude mitarbeitet
- [Karl Klammer am Desktop](https://niklasfauteck.de/blog/#karl-klammer-am-desktop): wer Tecki ist
- [Man fährt ja auch nicht ohne Helm](https://niklasfauteck.de/blog/#claude-code-setup-codequalitaet): die Regeln, mit denen die KI meinen Code prüft
