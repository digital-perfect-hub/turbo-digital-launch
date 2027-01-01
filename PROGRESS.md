# Digital-Perfect-Hub — Fortschritts-Log

Git-versioniertes Protokoll für Sessions, Entscheidungen und offene Baustellen. Für Menschen und jede Claude-Session sofort lesbar, ohne extra Tool-Zugriff. Ergänzt das automatische Claude-Gedächtnis (siehe CLAUDE.md → „Kontinuität zwischen Sessions"), ersetzt es nicht.

Neueste Einträge oben. Format: Datum, was gemacht/entschieden wurde, warum, was offen ist.

---

## 2027-01-01 (Startseite: Filme wieder ohne den neuen Schluss) — Rücknahme auf Wunsch des Inhabers (Vorschauzweig, nicht live)

- **Entscheidung:** Der Inhaber findet die beiden Fassungen davor besser. Der neue Schluss (schnaubender Stier, Mondlandung) ist verworfen. Gültig sind wieder „Ein Mensch“ mit Dachschild (1:28, `ein-mensch-dach-…`) und „Keine Kamera“ (1:24, `keine-kamera-…`).
- **Umsetzung:** `e492b45` nimmt `5a73a0f` zurück. Die vier Filmdateien sind Byte für Byte die aus `f91bc78`, Angaben, Texte und Tests ebenso. Geblieben ist nur die nachgebildete Browserfunktion `scrollIntoView` im Test.
- **Prüfungen:** Vitest 152 von 152 in 25 Dateien, TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler, Produktionsbau erfolgreich. Kein Test auf echten Telefonen.
- **Vorschau:** Commit `e492b45`, Bundle `index-BI7jJedl.js`, derselbe Bau wie am Mittag. Alle elf Mediendateien der Filme Byte für Byte gleich mit dem Repository, 76 von 76 Prüfungen am Rechner, Tablet und zwei simulierten Telefonen. Live unverändert auf `4071b25`, der Wartungsmodus bleibt an.
- **Kosten:** keine.
- **Offen:** Textkorrekturen des Inhabers, Test auf echten Telefonen, GO für `main` und für das Ausschalten des Wartungsmodus.

## 2027-01-01 (Startseite: neuer Schluss beider Filme) — der Stier schnaubt, „Keine Kamera“ mit Mondlandung (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber will am Ende beider Filme den Stier aus dem Logo in die Kamera blicken und schnauben sehen. In „Keine Kamera“ soll nach „Und wer hat diesen Film hier gemacht?“ kurz die Mondlandung kommen, als Scherz über die Fälschungslegende. Dazu das komplette Skript zum Korrigieren.
- **Stier:** Ausgangspunkt ist das Original-Logo auf dem Schild, die Bewegung ist auf ausdrücklichen Wunsch des Inhabers animiert (MiniMax H3). Sonst bleibt das Logo überall die unveränderte Originaldatei.
- **Mondlandung** (1:10 bis 1:17): altes Fernsehbild, „Und … Schnitt!“, das Studiolicht geht an, davor steht unser Regiestuhl, der Astronaut hebt den Finger vors Visier. Danach „Eben.“ mit der Fußnote „Die Mondlandung war echt.“ Der Hinweis steht auch unter dem Film, der Test `film` wacht darüber. Keine Flaggen, keine Zeichen der NASA, keine Originalaufnahmen.
- **Einbau:** Beide Filme dauern jetzt 1:32 und haben neue Dateinamen (`ein-mensch-stier-…`, `keine-kamera-mond-…`), die alten Dateien sind entfernt. Film 1 ist bis zum neuen Schluss unverändert.
- **Prüfungen:** Vitest 152 von 152 in 25 Dateien, TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler, Produktionsbau erfolgreich. Filme: −12,7 LUFS, Spitze −1,1 und −1,4 dBFS, Ton bis zum letzten Bild, Blitze nach WCAG 2.3.1 höchstens 24 % der Fläche (Grenze 25 %). Die Spracherkennung versteht in der neuen Stelle jedes Wort. Kein Test auf echten Telefonen.
- **Vorschau:** Commit `5a73a0f` läuft auf der Vorschau (Bundle `index-CFqQmFSn.js`), alle elf Mediendateien der Filme Byte für Byte gleich mit dem Repository, Status 206 für Teile, 401 ohne Anmeldung. 72 von 72 Prüfungen am Rechner, Tablet und zwei simulierten Telefonen. Live unverändert auf `4071b25`, der Wartungsmodus bleibt an.
- **Kosten:** 0,81 $ bei Higgsfield, das Guthaben dort ist damit aufgebraucht. Rund 8.500 Credits aus dem vorhandenen Monatskontingent von ElevenLabs. Keine Käufe, keine laufenden Kosten, keine neuen Abhängigkeiten.
- **Offen:** Textkorrekturen des Inhabers (danach geänderte Sätze neu sprechen und `script` in `content.ts` nachziehen), Abnahme des Klangs, Test auf echten Telefonen, GO für `main` und für das Ausschalten des Wartungsmodus.

## 2027-01-01 (Startseite: Film 2, Player und Plakate) — „Keine Kamera“ ersetzt „Kein Mensch“, sauberer Filmplayer fürs Telefon, eigene Filmplakate (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber will mit Film 2 Creator Studio vorstellen und zeigen, wie Film 1 entstanden ist: Leila plant, Kyra übergibt, der KI-Agent produziert. Dazu ein sauberer Player fürs Telefon, auch beim Drehen, und Vorschaubilder auf hohem Niveau.
- **Film „Keine Kamera“** (1:24, über den Automatisierungen): vom leeren Studio über die Sprachnachricht und den Plan bis zu Creator Studio, Schnitt auf den Takt und Freigabe durch einen Menschen. Gleicher Sprecher wie Film 1, eigener selbst berechneter Dubstep (150 BPM in halbem Tempo).
- **Echt und nachgestellt:** Die Oberfläche von Creator Studio ist das Programm selbst, gefüllt mit den Szenen aus Film 1 als Beispieldaten. Der Ablauf ist nachgestellt und gekürzt, die Gesichter von Leila und Kyra sind erfunden. Beides steht im Film und darunter. Registrierung und Verkauf kommen nicht vor, der Test `film` wacht darüber.
- **Player am Telefon** (`FilmPlayer.tsx`): In der Seite steht nur noch eine kleine Karte, ein Tipp öffnet den Film über den ganzen Bildschirm. Hochkant läuft die Hochfassung, quer die Querfassung, an derselben Stelle weiter. Es bleibt immer dasselbe Videoelement, nur dafür erlaubt ein iPhone danach noch Ton. Bis die andere Datei geladen ist, deckt ein Abzug des letzten Bildes die Lücke ab (vorher bis zu 1,8 s schwarz).
- **Filmplakate:** je Film quer (2400 px), hoch und als kleine Karte fürs Telefon. Motive aus Creator Studio (Grok Image 2.0), Logo als Originaldatei, auf der Leinwand die echte Ansicht des Editors. Wo der Abspielknopf sitzt, steht beim Film in `content.ts` (`play`); bei „Keine Kamera“ steht er auf dem Stativ. Wer ein Plakat tauscht, muss diese Werte mitziehen.
- **Einbau:** Unter Film 2 führt der Knopf zu Creator Studio. Der Beispielanruf bleibt unter „KI-Leitstand“. Dateien von „Kein Mensch“ und die alten Standbilder sind entfernt.
- **Prüfungen:** Vitest 152 von 152 in 25 Dateien, TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler, Produktionsbau erfolgreich. Film: je 2.508 Bilder, −12,6 LUFS, Spitze −0,7 dBFS, Blitze nach WCAG 2.3.1 höchstens 24 % der Fläche (Grenze 25 %), die Spracherkennung versteht alle 106 Wörter. Kein Test auf echten Telefonen.
- **Vorschau:** Commit `f91bc78` läuft auf der Vorschau (Bundle `index-BI7jJedl.js`), alle elf Mediendateien der Filme Byte für Byte gleich mit dem Repository, Film in Teilen abrufbar (Status 206), ohne Anmeldung Status 401. 99 von 99 Prüfungen am Rechner, Tablet und zwei simulierten Telefonen. Davor schlugen Prüfungen fehl, weil das Skript noch die entfernte Längenanzeige suchte und vier Läufe zugleich die Leitung auslasteten; an der Seite ist dafür nichts geändert. Live unverändert auf `4071b25`, der Wartungsmodus bleibt an.
- **Kosten:** 3,17 $ bei Higgsfield (Film 2,45 $, Plakate 0,72 $), rund 2.000 Credits aus dem vorhandenen Monatskontingent von ElevenLabs. Keine Käufe, keine laufenden Kosten, keine neuen Abhängigkeiten.
- **Offen:** Abnahme durch den Inhaber (Klang und Betonung können Tests nicht beurteilen), einzelne Stellen in Film 1, Test auf echten Telefonen, GO für `main` und für das Ausschalten des Wartungsmodus. Mit dem Livegang sind die Namen Leila und Kyra öffentlich.

## 2027-01-01 (Startseite: Film 1 mit Dachschild) — „Ein Mensch“ neu vertont und auf den Takt geschnitten (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber will den Release-Film „Ein Mensch“ behalten, aber mit anderer Sprecherstimme, viel mehr Dubstep und Bass und mit einem riesigen Schild samt Logo auf dem Hochhaus, das in die Szene „Digital-Perfect“ überleitet. Ein Zwischenentwurf mit anderem Konzept ist abgelehnt und kam nie ins Repository.
- **Film „Ein Mensch“** (jetzt 1:28): Text Wort für Wort unverändert. Neu sind Stimme, Musik (selbst berechneter Dubstep, 144 BPM in halbem Tempo, vier große Drops) und Schnitt: Jede Kante sitzt auf einem Sechzehntel, und das Bild pulsiert mit dem Basspegel. Neue Bilder: fünf Plattformen auf fünf Bassschlägen, „Programmieren, Prüfen, Posten, Überwachen“, die Website zerspringt zu ihren fünf Schichten, eine echte Seite baut sich Kachel für Kachel auf.
- **Dachschild:** Zwei neue Filmszenen aus Creator Studio (MiniMax H3): Auf dem wachsenden Hochhaus schlägt ein leeres Schild ein, die Kamera rast die Fassade hoch. Das Logo darauf ist die Originaldatei, Bild für Bild eingesetzt, mit unveränderten Proportionen und ohne den alten Zusatz unter dem Namen.
- **Blitze:** Alle Abschnitte sind nach WCAG 2.3.1 gemessen (höchstens drei Blitze je Sekunde auf mehr als einem Viertel der Fläche). Der letzte Drop lag in der ersten Fassung darüber und ist gedämpft.
- **Einbau:** `content.ts` nennt neue Dateien (`ein-mensch-dach-…`) und die Länge, die vier alten Dateien sind entfernt. Das Standbild zeigt das Hochhaus mit leuchtendem Logo. Sonst ist an der Seite nichts geändert, Film 2 bleibt, wie er ist.
- **Prüfungen:** Vitest 139 von 139 in 24 Dateien, TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler, Produktionsbau erfolgreich. Film: je 2.628 Bilder ohne Meldung gerechnet, −12,7 LUFS, Spitze −1,1 dBFS, die Spracherkennung versteht in der fertigen Mischung alle 136 Wörter. Kein Test auf echten Telefonen.
- **Vorschau:** Commit `4897614` läuft auf der Vorschau (Bundle `index-H62fFv9Y.js`), alle neun Mediendateien der Liste Byte für Byte gleich mit dem Repository, Film in Teilen abrufbar (Status 206, das braucht das iPhone), ohne Anmeldung Status 401. 58 von 58 Filmprüfungen am Rechner, Tablet und simulierten Telefon. Davor schlugen einzelne Prüfungen fehl, beide Ursachen lagen im Prüfskript (Start ohne abgefangene Ablehnung, nur 8 s Wartezeit beim Sprung ans Filmende), an der Seite ist dafür nichts geändert. Live unverändert auf `4071b25`, der Wartungsmodus bleibt an.
- **Kosten:** 1,75 $ bei Higgsfield, rund 2.940 Credits aus dem vorhandenen Monatskontingent von ElevenLabs. Keine Käufe, keine laufenden Kosten, keine neuen Abhängigkeiten.
- **Offen:** Abnahme von Stimme und Musik durch den Inhaber (Tests können das nicht hören), Test auf echten Telefonen, Entscheidung zu Film 2, GO für `main` und für das Ausschalten des Wartungsmodus.

## 2027-01-01 (Startseite: Release-Fassung) — beide Werbefilme neu, Texte auf Entwicklungspartner geschärft, direkter Kontakt (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber will am 01.01.2027 öffentlich starten. Die Filme „Ein Mensch“ und „Kein Mensch“ behalten ihr Konzept, bekommen aber neue Texte, stärkere Bilder, je einen eigenen Soundtrack und eine eigene Sprecherstimme für Digital-Perfect. Die Startseite bleibt gestalterisch, wie sie ist.
- **Film „Ein Mensch“** (1:19, bei den Leistungen): über zehn eigene Plattformen, ein Mensch mit Verantwortung, eine Armee von KI-Agenten. Kern ist der Satz „Eine Website allein ist noch kein Geschäftsmodell“. Text nach der Vorlage des Inhabers.
- **Film „Kein Mensch“** (1:06, über den Automatisierungen): Der KI-Leitstand erzählt selbst, der Beispielanruf ist jetzt als Gespräch ausgespielt. Er steht durchgehend als nachgestellt im Bild, Projekt „Polarfuchs“ und die Personen sind erfunden.
- **Machart:** Räume, Schrift, Fenster, Scherben und Spiegelungen kommen aus einem eigenen WebGL-Werkzeug mit Bewegungs- und Tiefenunschärfe, dazu acht neue Kinoszenen aus Creator Studio (MiniMax H3). Zwei verschiedene Soundtracks, beide selbst berechnet und ohne fremde Lizenz: Orchester mit tiefem Bass (72 BPM) und dunkel-elektronisch (124 BPM).
- **Stimme:** KI-Stimme aus ElevenLabs (`eleven_v4`), neu und nur für Digital-Perfect, auch im Beispielanruf auf der Seite. Eine zweite Stimme spricht im Film die angerufene Unternehmerin.
- **Bewusst nicht gesagt:** Jahresumsätze. Der Inhaber lässt sie nur zu, wenn sie belegt und freigegeben sind. Der Test `film` wacht darüber.
- **Beim Erneuern beachten:** Um den Leitstand kreisen genau die Plattformen, die er wirklich prüft. Das PV Lead System fehlt in beiden Filmen, seine Demo ist nicht freigegeben. Neue Fassungen brauchen neue Dateinamen (hier `-2027`), sonst zeigen Zwischenspeicher die alten.
- **Texte:** Kopfbereich nennt Websites, Vergleichsportale und „Was wir für Kunden bauen, nutzen wir selbst“, dazu „10+ Jahre Erfahrung“ und „10+ eigene Plattformen“. Leistungen heißen „Wir bauen, was hinter der Website steckt.“ Ergänzt sind Affiliate-Plattformen, die Auswahl der Projekte („Wir nehmen nicht jedes Projekt an“) und die Dauer der Erfahrung im Gründerteil. Zahlen nach Angabe des Inhabers vom 31.12.2026.
- **Kontakt:** Neben dem Formular stehen jetzt Telefon und E-Mail (`DirectContact` in `Shell.tsx`). Die E-Mail kommt wie in der Fußzeile aus den Einstellungen der Website, beides stimmt mit dem Impressum überein.
- **Einbau** (`Film.tsx`): Ab einer Minute steht die Länge in Minuten. Sonst unverändert: Vor dem Antippen lädt nur das Standbild, kein Ton startet von selbst.
- **Prüfungen:** Vitest 139 von 139 in 24 Dateien, TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler, Produktionsbuild erfolgreich. Auf der Vorschau 132 von 132 Funktionsprüfungen für die geänderten Bereiche (Filme, Beispielanruf, Leitstand, Leistungen, Texte, Formular mit nachgestellter Antwort) am Rechner, am simulierten Tablet und Telefon, dazu alle 13 Seiten am simulierten Telefon ohne Fehler, ohne seitliches Überlaufen und ohne Platzhalter. Keine vollständige Prüfserie, so war es beauftragt. Ladezeit nicht neu gemessen: Beim Seitenstart kommt nichts dazu, die Filme (9,3 bis 12,5 MB) laden erst nach dem Antippen.
- **Kosten:** 3,91 $ bei Higgsfield für acht Szenen. Stimmen im vorhandenen Monatskontingent von ElevenLabs (rund 2.000 Zeichen). Keine laufenden Kosten, keine neuen Abhängigkeiten.
- **Vorschau:** Commit `0b4cb24` läuft auf der Vorschau (Bundle `index-CPsBqo3w.js`), alle neun neuen Mediendateien Byte für Byte gleich mit dem Repository, Filme in Teilen abrufbar (Status 206, das braucht das iPhone), ohne Anmeldung Status 401. Live unverändert auf `4071b25`, der Wartungsmodus bleibt an.
- **Offen vor dem Livegang:** GO des Inhabers für `main` und für das Ausschalten des Wartungsmodus, Abnahme von Stimme, Betonung und Musik (Tests können das nicht hören), Test auf echten Telefonen, eine echte Testanfrage über das Formular.

## 2026-12-31 (Startseite: neue Filme) — „Ein Mensch“ und „Kein Mensch“ ersetzen die ersten Erklärfilme, neuer Beispielanruf (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber hat die beiden ersten Filme abgelehnt („das passt überhaupt noch nicht“) und Stil und Sprecher neu vorgegeben. „Nach Maß“ und „Sonntag, 14:32 Uhr“ sind samt Dateien entfernt.
- **Stil:** Schwarz, Weiß und das Orange der Marke, Rot nur bei der Störung. Große Schrift, die Wort für Wort mit dem Sprecher kommt, harte Schnitte auf den Takt, Stille vor dem Einschlag. Acht neue Kinoszenen (MiniMax H3), dazu die Nachtszene aus der ersten Runde. Schrift, Fenster, Musik und Geräusche sind selbst gebaut.
- **Sprecher:** KI-Stimme aus ElevenLabs (`eleven_v4`), vom Inhaber ausgewählt, in beiden Filmen und im Beispielanruf dieselbe.
- **Film „Ein Mensch“** (36 s, bei den Leistungen): über zehn eigene Plattformen, ein Entwickler, zwei Hände voll KI-Agenten, und online geht nichts, bevor ein Mensch es freigibt. Ansichten, Code (`sound.ts`, gekürzt) und Testlauf (133 von 133 vom 31.12.2026) sind echt.
- **Film „Kein Mensch“** (37 s, über den Automatisierungen): Der KI-Leitstand erzählt selbst. Projekt „Polarfuchs“ ist erfunden, das steht im Bild und unter dem Film.
- **Beim Erneuern beachten:** Auf dem Rundgang stehen genau die fünf Websites aus dem Programm des Leitstands. Das Schild „läuft“ tragen nur Systeme, die wirklich laufen. Das PV Lead System fehlt im Film deshalb absichtlich, seine Demo ist nicht freigegeben.
- **Einbau** (`Film.tsx`, `FILMS.ein` und `FILMS.kein`): Unter 560 px läuft echtes Hochformat (9:16), nie höher als der Bildschirm, darüber 16:9. Ein laufender Film behält sein Format, auch wenn man das Telefon dreht (`is-tall`, `is-wide`).
- **Beispielanruf:** neu gesprochen, beginnt mit „Hallo, hier ist dein Leitstand“, 38 s. Klingeln, Pausen und Auflegen stecken in `beispielanruf.mp3`, die Wortzeiten in `WATCH_CALL`.
- **Beim Zurückgehen** (`usePagePosition` in `Shell.tsx`): Wer zurückging, bevor die nächste Seite geladen war, sah die Startseite von oben an die alte Stelle rollen oder blieb oben stehen. React hatte sie nur versteckt, und das Merken der Stelle hielt das für einen Wechsel innerhalb der Seite. Behoben, neuer Test `page-position`.
- **Prüfungen:** Vitest 138 von 138 in 24 Dateien, TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler, Produktionsbuild erfolgreich. Funktionsprüfung auf der Vorschau am Rechner, am simulierten Tablet und Telefon 354 von 354. Nur in der ersten, überlasteten Runde fielen acht Punkte durch, einzeln wiederholt bestanden sie alle. Wortlaut der Aufnahmen per Spracherkennung geprüft. Ladezeit im Wechsel mit der vorigen Fassung gemessen (je fünf Läufe, stark ausgelasteter Rechner), größtes Element: Telefon mit 4G und vierfach gebremstem Prozessor 4,3 statt 4,8 s bei einer Streuung von 3,5 bis 7,4 s, Rechner 2,9 statt 2,6 s bei 2,5 bis 3,2 s, Datenmenge beim Start 751 statt 761 KB und unverändert 918 KB. Ein messbarer Unterschied ist das nicht.
- **Kosten:** 3,82 $ bei Higgsfield für acht Szenen. Stimme und Spracherkennung liefen im vorhandenen Monatskontingent (rund 2.000 Zeichen). Keine laufenden Kosten, keine neuen Abhängigkeiten.
- **Vorschau:** Commit `915577c` läuft auf der Vorschau (Bundle `index-CZ5UN6CC.js`), alle neun neuen Mediendateien Byte für Byte gleich mit dem Repository, Filme und Ton in Teilen abrufbar (Status 206, das braucht das iPhone), ohne Anmeldung Status 401. Live unverändert auf `4071b25`, der Wartungsmodus bleibt an.
- **Offen:** eigenes GO für `main`, Abnahme von Aussprache, Betonung und Musik durch den Inhaber (Tests können das nicht hören), Test auf echten Telefonen.

## 2026-12-31 (Startseite: Stimme und zwei Erklärfilme) — Beispielanruf mit Ton, „Nach Maß“ und „Sonntag, 14:32 Uhr“ (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber gibt ElevenLabs, Creator Studio und Higgsfield für die Startseite frei: den Beispielanruf vertonen und an passenden Stellen Erklärvideos bauen, die zu Digital-Perfect passen. Stimme: deutsch, dunkel, seriös, ausdrücklich nicht österreichisch.
- **Stimme:** „Basti – Deep Documentary Voice“ aus der Bibliothek von ElevenLabs (`eleven_multilingual_v2`), für Anruf und beide Filme dieselbe. Es ist absichtlich nicht die echte Stimme des Leitstands, die bleibt intern. Der Anruf beginnt jetzt mit „Hallo“ statt „Servus“.
- **Beispielanruf** (`Call.tsx`, `callTiming.ts`): läuft von selbst weiter stumm. „Mit Ton anhören“ beginnt von vorn, dann gibt die Aufnahme den Takt vor und jedes Wort wird hell, wenn es zu hören ist (`at` in `WATCH_CALL`). Markus' Zeilen sind nicht gesprochen. **Die Tondatei enthält Klingeln, Pausen und Auflegen. Wer Text oder RING, TURN, END ändert, muss sie neu schneiden.**
- **Film „Nach Maß“** (38 s, bei den Leistungen): vom Einheitsprogramm über Gespräch und Plan bis zu den eigenen Plattformen. Der orange Faden führt durch den ganzen Film.
- **Film „Sonntag, 14:32 Uhr“** (44 s, über den Automatisierungen): Der KI-Leitstand erzählt, was bei einem Ausfall passiert. Von dort führt ein Knopf zum Beispielanruf.
- **Machart:** eigene Schrift, Grafik, Musik und Geräusche, dazu sieben Kinoszenen aus unserem Creator Studio (MiniMax H3). Gezeigt werden nur echte Ansichten der eigenen Plattformen. Geschichte und Projekt „Polarfuchs“ sind erfunden, das steht unter dem Film. Die Musik ist selbst gerechnet, keine fremde Lizenz.
- **Einbau** (`Film.tsx`, `FILMS` in `content.ts`): Bis zum Antippen lädt nur ein Standbild. Ab 720 px läuft 16:9, darunter 4:5. Es spricht immer nur einer (`sound.ts`): Startet ein Film oder der Anruf, hält der andere an. Solange ein Film spricht, ruht der Ablauf darunter. Aus dem Bild gescrollt schweigt alles. Unter jedem Film stehen der gesprochene Text und der Hinweis, was mit KI gemacht ist.
- **Beim Erneuern:** Filme und Ton haben feste Namen in `public/media/filme`. Neue Fassungen brauchen neue Namen, sonst zeigen Zwischenspeicher die alte.
- **Prüfungen:** Vitest 133 von 133 in 23 Dateien (neu: `film`, dazu acht Fälle in `leitstand`), TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler und Hinweise in den berührten Dateien, Produktionsbuild erfolgreich. Funktionsprüfung auf der Vorschau am Rechner, am simulierten Tablet und Telefon 352 von 352. Fünf davon bestanden erst einzeln wiederholt: Im gleichzeitigen Lauf mehrerer Browser lud der Hero-Film auf der Vorschau zu langsam für die festen Wartezeiten des Prüfskripts. Ladezeit im Wechsel mit der vorigen Fassung gemessen (je zehn Läufe, mittlerer Wert, ausgelasteter Rechner): Telefon mit 4G und vierfach gebremstem Prozessor, größtes Element nach 3,98 statt 3,86 s bei einer Streuung von 2,8 bis 4,2 s, Rechner 1,81 statt 1,74 s bei 1,2 bis 2,3 s, Datenmenge beim Start 760 statt 757 KB und 918 statt 913 KB. Ein messbarer Unterschied ist das nicht.
- **Kosten:** 3,19 $ bei Higgsfield für sieben Szenen, die Stimme lief im vorhandenen Monatskontingent. Keine laufenden Kosten, keine neuen Abhängigkeiten.
- **Vorschau:** Commit `9e38282` läuft auf der Vorschau (Bundle `index-B85kIB2k.js`), alle neun neuen Dateien Byte für Byte gleich mit dem Repository, Filme und Ton in Teilen abrufbar (Status 206, das braucht das iPhone), ohne Anmeldung Status 401. Live unverändert auf `4071b25`, der Wartungsmodus bleibt an.
- **Offen:** eigenes GO für `main`, Abnahme von Aussprache, Betonung und Musik durch den Inhaber (Tests können das nicht hören), Test auf echten Telefonen.

## 2026-12-31 (Startseite: KI-Leitstand und Kamerafahrt) — dritte Automatisierung mit Beispielanruf, Projektseiten gleiten durchs Fenster (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber will den KI-Leitstand als dritte Automatisierung, mit einer Beispielnachricht ohne echte Projektnamen und einer Erklärung, wie der Anruf zustande kommt. Bei den Projekten haben sich nur RankScout und TierTarif optisch verändert, der Rest soll bleiben. In den Projektfenstern soll die Seite langsam durchlaufen, „wie in einem Film“.
- **KI-Leitstand:** fünf Stationen von der Prüfung bis zur Entscheidung (`WATCH`), darunter ein Beispielanruf zum Mitlesen (`WATCH_CALL`, `Call.tsx`, Sprechtempo in `callTiming.ts`). Der ganze Text steht von Anfang an da und wird Wort für Wort hell, dadurch verschiebt sich nichts. Am Rechner führt das Gespräch den Ablauf darüber. Gespräch und Projektname sind erfunden, das sagen die Überschrift („Beispiel: …“) und der Hinweis darunter. Abläufe und Zahlen stammen aus dem Programm des Leitstands, nachgelesen am 31.12.2026. **Ändert sich dort etwas, hier mitziehen.** Einen Ton gibt es nicht. Genaue Ruhezeiten nennt die Seite absichtlich nicht.
- **Aufbau-Grafik:** neuer Baustein „KI-Leitstand“, verbunden mit Digital-Perfect, dem Server und den überwachten Plattformen RankScout, TierTarif, Pudel Schulz und Media-Bro.
- **Kamerafahrt** (`Ride.tsx`, `rideClock.ts`): Im Fenster des vorderen Projekts gleitet eine lange Aufnahme der echten Seite, hält an ausgewählten Stellen und beginnt dann von vorn. Weder GIF noch Video, sondern ein WebP je Seite, bewegt über `transform`: schärfer, kleiner und unabhängig davon, ob ein Telefon Videos von selbst startet. Sie läuft nur, wenn das Fenster steht und im Bild ist, und die Aufnahme lädt erst dann. Kopfzeilen und Seitenleisten, die auf der echten Seite stehen bleiben, stehen auch hier (`pin`). Pausenknopf am Fenster, dieselbe Wahl wie bei den Filmen. Ohne Fahrt bleiben M&M Pools (Shop noch geschlossen) und Kraftstamm (Altersabfrage).
- **Aufnahmen vom 31.12.2026:** RankScout und TierTarif zeigen den heutigen Stand. Die übrigen Ansichten sind in derselben Gestaltung neu aufgenommen, damit sie auf das erste Bild der Fahrt passen, M&M Pools und Kraftstamm sind unverändert. Creator Studio zeigt die echte Oberfläche mit unseren KI-Figuren. Beim nächsten Erneuern neue Dateinamen mit Datum vergeben und in `take(…)` Höhe und Haltepunkte anpassen. 26 ersetzte Bilder sind gelöscht.
- **Alter Fehler behoben:** Wer etwa 0,7 s nach einem Projekt auf ein weiter entferntes klickte, blieb beim ersten stehen. Das Ausklingen der vorigen Bewegung setzte das neue Ziel zurück (`leap` in `Platforms.tsx`, Test `project-rail`).
- **Prüfungen:** Vitest 114 von 114 in 22 Dateien (neu: `ride`, `leitstand`, `project-rail`; `repo-secrets` riss im vollen Lauf auf dem ausgelasteten Rechner sein Zeitlimit von 5 s und bestand einzeln mit mehr Zeit), TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler in den berührten Dateien, Produktionsbuild erfolgreich. Funktionsprüfung auf der Vorschau am Rechner und am simulierten Telefon 294 von 294. Fünf davon meldeten zuerst Fehler, weil das Prüfskript nach fester Zeit maß statt auf ein geladenes Bild oder das Ende einer Einblendung zu warten; die Seite blieb unverändert. Ladezeit im Wechsel mit der vorigen Fassung gemessen (je fünf Läufe, mittlerer Wert): Telefon mit 4G und vierfach gebremstem Prozessor, größtes Element nach 2,48 statt 2,53 s, Blockierzeit 2,6 statt 2,3 s bei starker Streuung (1,8 bis 3,1 s), Rechner 1,35 statt 1,43 s. Abrufe beim Start unverändert 24.
- **Vorschau:** Commit `043c700` läuft auf der Vorschau (Bundle `index-BE6sEI6X.js`), alle 46 neuen Bilder Byte für Byte gleich mit dem Repository, ohne Anmeldung Status 401. Live unverändert auf `4071b25`, der Wartungsmodus bleibt an.
- **Offen:** eigenes GO für `main`, Test auf echten Telefonen, gesprochene Stimme für den Beispielanruf (kostet einen Aufruf beim Sprachdienst, Entscheidung beim Inhaber).

## 2026-12-31 (Startseite: Ladebild, Referenzen, Texte) — kein Bild mehr vor der Seite, Poster ohne Thema (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber will die ganze Startseite durchgehen: Projekte und Kundenreferenzen prüfen, alle Texte menschlich, locker und schnell lesbar, die Poster ohne Nische und mit 12 bis 18 Pins am Tag pro Account. Dazu kam eine Bildschirmaufnahme von seinem iPhone: Beim Laden stand kurz das ganze Bild von Maria allein da.
- **Ladebild, Ursache:** Das Ladebild zeigte das Standbild des Films, bevor die Überschrift da war. Danach stiegen deren Zeilen einzeln auf und waren kurz halb abgeschnitten. In der Aufnahme lehnt das iPhone den Autostart ab, dort blieb das Standbild ohnehin stehen.
- **Ladebild, neu:** dunkler Grund und sofort die fertige Überschrift in der richtigen Schrift (`index.html`: `__dpBootText`, die Schrift wird vorab geladen, nach 0,8 s erscheint der Text auch ohne sie). Der Film blendet erst ein, wenn er wirklich läuft (`is-lit` in `media.tsx`). Das Standbild kommt nur, wenn der Autostart abgelehnt wird, kein Film gewünscht ist oder er länger als 0,7 s braucht, und dann weich hinter dem fertigen Text. **Regel: Vor der fertigen Seite steht nie ein Bild ohne Text.** Die Überschrift bewegt sich beim Laden nicht mehr.
- **Projekte, am 31.12. live geprüft:** RankScout hat seit 30.12. eine neue Gestaltung, Ansicht und Text sind erneuert (`system-rank-scout-regal*`). mmpool.at zeigt nur „Wir eröffnen in Kürze“ und ein Passwortfeld. Der Inhaber will das Projekt trotzdem zeigen: `soon` statt `href` in `PROJECTS`. **Sobald der Shop offen ist, `href` wieder eintragen und `soon` entfernen.** Bis dahin fehlt M&M Pools auf `/projekte`, weil diese Seite nur offene Projekte verspricht. Alle übrigen verlinkten Seiten sind erreichbar.
- **Kundenstimmen:** Google-Profil am 31.12.2026: 5,0 bei 24 Bewertungen. Alle Zitate stehen dort, der Wortlaut ist jetzt genau übernommen. Die Stimme zum Shop Kraftstamm stand bei Google unter einem anderen Namen als hier. Auf Wunsch des Inhabers ist sie durch eine andere öffentliche Bewertung ersetzt (Gregor, SEO). Die Zuordnung liegt im Code (`VOICE_LABELS`, `voicesOf`), in der Datenbank stehen noch die alten Einträge.
- **Poster:** Weder Thema noch Beispielbilder, stattdessen ein Beispieltag als Zeitleiste (`Day` in `Automations.tsx`). Zahlen: Facebook 3 am Tag und rund 90 im Monat, Pinterest 12 bis 18 am Tag pro Account und bis zu 540 im Monat (18 × 30). Die Pinterest-Zahl ist eine Angabe des Inhabers. Wie viele Accounts es sind, nennt die Seite auf seinen Wunsch nicht. Zwölf alte Bilder sind gelöscht.
- **Texte:** ganze Startseite überarbeitet. Unverändert: H1, Schaltflächen, Menü, Fußzeile, Anliegen im Formular und die Unterseiten.
- **Prüfungen:** Vitest 84 von 84 in 19 Dateien (neu: `film-stage`, `automations`), TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler und ohne neue Hinweise in den berührten Dateien, Produktionsbuild erfolgreich. Funktionsprüfung am Rechner und am simulierten Telefon 213 von 213. Ansichten in sechs Größen von 320 bis 1920 px ohne Überlauf und ohne Konsolenfehler. Ladevorgang am simulierten Telefon ohne Autostart (390 × 844, Prozessor vierfach gebremst, 4G): Bild ohne Text vorher 2,9 s, jetzt 0 s. Übergabe an die fertige Seite im Mittel 2,5 statt 2,9 s (je drei Läufe), Layoutverschiebung höchstens 0,002 statt 0,035.
- **Vorschau:** am 31.12.2026 auf `990e348` ausgerollt. Funktionsprüfung dort 213 von 213, vier davon erst im zweiten Lauf: Beim ersten luden fünf Browser gleichzeitig Filme. Aufgefallen ist dabei ein alter kleiner Fehler: Bei langsamem Netz landet „Zurück“ etwa eine Textzeile höher (alte Fassung 25 px, neue 32 px). Nicht geändert.
- **Offen:** eigenes GO für `main`, Test auf echten Telefonen, alte Namen in `home_testimonials` beim Livegang ersetzen.

## 2026-12-31 (Neues Porträt des Inhabers) — ein Bild, drei Zuschnitte (Vorschauzweig, nicht live)

- **Auftrag:** Der Inhaber hat ein neues Bild von sich geliefert. Es ersetzt das alte überall und soll zu einer Geschäftsseite passen.
- **Zuschnitte** (`public/media/gruender/`, aus dem Original mit 1024 × 1536 px, nur beschnitten): ganz (2:3) im Abschnitt „Dein Ansprechpartner“ ab 860 px Breite, bis zur Hüfte (4:5) am Telefon und auf `/kontakt`, nur der Kopf (192 px) im Menü und in der Aufbau-Grafik. Pfade stehen in `FOUNDER` (`content.ts`).
- **Layout:** Am Rechner ist das Bild jetzt so hoch wie der Text daneben, und der Blick geht zum Text. Die Entsättigung aus der alten Gestaltung ist entfallen, ebenso die starke Vergrößerung im Menü.
- **Hinweis:** Unter den großen Ansichten steht „Porträt mit KI erstellt“ (`FOUNDER.note`), wie bei den übrigen KI-Bildern der Seite. Die Bestätigung des Inhabers steht aus.
- **Alte Adresse:** `/markus-schulz-gruender-ceo-digital-perfect.webp` bleibt bestehen und zeigt jetzt das neue Bild. Die Kontakt-Startseite (`contact-homepage.ts`) und Verweise von außen brauchen deshalb keine Änderung. Das unbenutzte `src/assets/dp-hero-markus.png` mit einem noch älteren Bild ist gelöscht.
- **Datenbank:** In den öffentlich lesbaren Inhalten (Einstellungen, Hero, Team, Kundenstimmen, Portfolio, Produkte) liegt kein Bild des Inhabers. Nichts geändert.
- **Prüfungen:** Vitest 71 von 71, TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler in den berührten Dateien, Produktionsbuild erfolgreich. Lokal in sechs Fenstergrößen von 320 bis 1920 px ohne Überlauf und ohne Konsolenfehler, Bildgröße und Schärfe zusätzlich bei 1280 und 2560 px gemessen.
- **Vorschau:** am 31.12.2026 auf `9462a5f` ausgerollt. Die vier Bilddateien stimmen dort Byte für Byte mit dem Repository überein, geprüft am Rechner, Tablet und simulierten Telefon. Mit diesem Stand ist auch die Creator-Studio-Produktseite mit den geplanten Preisen vom 30.12. zum ersten Mal auf der Vorschau.
- **Offen:** Bestätigung des Hinweises „Porträt mit KI erstellt“, eigenes GO für `main`, Test auf echten Telefonen.

## 2026-12-30 (Creator Studio: neues Geschäftsmodell) — Preise, Einrichtung und Fragen auf der Produktseite (Vorschauzweig, nicht live)

- **Auftrag:** Die Produktseite beschreibt das neue Modell: Kunden bezahlen uns nur die Software. Bilder und Videos erzeugen sie über ihr eigenes API-Konto bei Higgsfield und bezahlen sie dort. Guthaben und Nachkaufpakete entfallen. Die Preise sind Zielpreise und vom Inhaber noch nicht freigegeben, der Verkauf bleibt aus.
- **Preise** (`Pricing.tsx`): Die Seite nimmt nur noch eine Preisliste mit `billing: "own_key"` an. Je Tarif stehen Monats- und Jahrespreis netto, die Monatskontingente (Zeichen der Sprecherstimme, Texte vom Prompt-Assistenten) und der Leistungsumfang aus den Schaltern des Tarifs. Im Code steht weiterhin kein Preis. `pricing-preview.json` ist neu aus dem Modell des Studios erzeugt (`publicPricing` mit eingeschaltetem Modell) und bei jeder Preisänderung vor dem Start neu zu erzeugen.
- **Sichtbarkeit:** Auf `digital-perfect.com` bleibt die Preistabelle ausgeblendet, bis `VITE_STUDIO_PRICING_RELEASED=true` gesetzt ist. Neu: Die geschützte Vorschau und die lokale Ansicht zeigen die geplanten Preise auch ohne die Variable, mit dem Hinweis „geplante Preise, noch nicht gültig“ (`showsPricing`). Ohne Tabelle steht der Kostenabschnitt ohne Preise, mit denselben vier Zusagen (`CostPoints`).
- **Einrichtung:** Gleich nach den Preisen erklären vier Schritte, was ein Kunde bei Higgsfield braucht (`steps` in `pages.ts`). Ein normales Higgsfield-Abo reicht nicht. Die Angaben zu Mindestaufladung und Abrechnung stammen von der Hilfeseite von Higgsfield vom 30.12.2026.
- **Häufige Fragen:** fünf neue Antworten (Wofür bezahle ich, Kosten bei Higgsfield, Abo oder API, Sicherheit des Schlüssels, aufgebrauchtes Kontingent). Die Richtwerte 0,10 und 0,50 US-Dollar sind eigene Beobachtungen vom November 2026. Freie Bilder lassen sich jetzt laut Seite im Kalender einplanen, das kann das Studio erst mit der nächsten Veröffentlichung.
- **Reihenfolge beim Livegang:** Diese Fassung beschreibt den Stand des Studios nach dessen nächster Veröffentlichung (eigener Schlüssel in jedem Tarif, Kalender mit freien Bildern). Sie gehört deshalb erst danach auf `main`.
- **Prüfungen:** Vitest 71 von 71, TypeScript 106 Altfehler ohne neue, ESLint ohne Fehler in den berührten Dateien, Produktionsbuild erfolgreich. Am Rechner, am Tablet und an zwei simulierten Telefonen (390 und 320 px) angesehen, ohne Überlauf.
- **Offen:** Freigabe der Preise und Kontingente, eigenes GO für `main`, Test auf echten Telefonen.

## 2026-12-30 (Abnahme der Startseite) — Freie Bilder genannt, Pinterest ohne festen Takt (Vorschauzweig, nicht live)

- **Abnahme:** Der Inhaber hat die Vorschau am 30.12.2026 abgenommen. Bestätigt sind auch die Beschriftungen der drei Kundenstimmen, die Nennung der beiden Shops und die Einordnung von Sternencode bei den Kundenprojekten. Das GO für `main` steht noch aus, `main` bleibt auf `4071b25`.
- **Freie Bilder:** Creator Studio erzeugt seit 30.11.2026 auch einzelne Bilder ohne Creator, allein aus einem Satz. Startseite, `/creator-studio` und die Antwort „Geht es auch ohne Creator?“ (auch in den strukturierten Daten) nennen das jetzt. Bewusst nicht behauptet: Ein freies Bild lässt sich im Kalender noch nicht einplanen (das geht nur mit freien Videos) und nimmt keine Vorlage an, etwa ein eigenes Produktfoto.
- **Pinterest-Poster:** Zahl und Uhrzeiten der Pins wechseln nach neuer Vorgabe. `AUTOMATIONS` und `AGENT_NODES` in `content.ts` nennen deshalb weder eine feste Zahl noch einen Takt und müssen bei einer neuen Vorgabe nicht mehr angepasst werden. Die Angaben zum Facebook-Poster (11, 17 und 20 Uhr) stimmen unverändert.
- **Prüfungen:** Vitest 69 von 69, TypeScript 106 Altfehler ohne neue, ESLint ohne Befund in den berührten Dateien, Produktionsbuild erfolgreich. Die geänderten Stellen am Rechner und am simulierten Telefon angesehen, ohne Überlauf.
- **Fallstrick:** Im Bauordner ohne Umgebungsdatei starten zwei Testdateien nicht („supabaseUrl is required“). Das ist kein Fehler im Code, die Tests gehören in den Projektordner.
- **Offen:** eigenes GO für `main`, Test auf echten Telefonen und in Safari.

## 2026-12-26 (Korrekturrunde nach Phase 04, Startseite) — Projekte zum Blättern, Aufbau-Grafik, laufende Automatisierungen (Vorschauzweig, nicht live)

- **Auftrag:** Korrekturen des Inhabers vom 26.12.2026 nach der Durchsicht der Vorschau. `main` bleibt auf `4071b25`, die Vorschau steht auf `a88657f`.
- **Hero:** Über der Kapitelsteuerung steht jetzt „Unser eigenes Portfolio“ und führt zu den Projekten (`HERO_OWN`). Das fünfte Kapitel zeigt Media-Bro statt Sternencode, weil Sternencode nun als Kundenprojekt geführt wird. In die Projektbühne fährt beim Scrollen Creator Studio (`HERO_DOCK`), das Hauptprojekt.
- **Projektbühne** (`Platforms.tsx`): Alle zehn Projekte stehen in einer Reihe nebeneinander statt untereinander. Weiter geht es mit Pfeilen links und rechts, Wischen, Pfeiltasten oder den Namen darunter, am Ende beginnt die Reihe von vorn. Technisch ist sie ein gewöhnlicher waagrechter Scrollbereich mit Einrasten: Welches Projekt vorn steht, sagt allein seine Stellung. Die übrigen Flächen sind nicht bedienbar (`inert`), bleiben aber im Dokument, damit Suchmaschinen und Sprungmarken wie `#projekt-tiertarif` sie finden. `Portfolio.tsx` mit den aufklappbaren Karten entfällt.
- **Übergabe des Fensters:** Sobald die Reihe sich bewegt, steht in der ersten Fläche dasselbe Fenster an derselben Stelle (`handed` in `Hero.tsx`), mit Blickpunkt und Tiefe des Hero-Raums im selben Maßstab. Wer blättert, bevor das Fenster angekommen ist, sieht eine kurze Überblendung (`soft`). Der Weg endet, sobald die Fläche ganz im Bild steht; ist sie höher als der Bildschirm, wenn sie unter der Navigation ankommt.
- **Einteilung nach Vorgabe des Inhabers:** Sternencode bei den Kundenprojekten, PV Lead System bei den eigenen Plattformen. Es gibt nur noch diese zwei Gruppen.
- **Aufbau-Grafik** (`Blueprint.tsx`, Daten in `content.ts`, Sprungmarke `#aufbau`): Digital-Perfect oben, darunter Creator Studio, Projekte, Agenten und Server. Gezeigt werden nur Verbindungen, die nachgesehen sind. Ein Klick auf einen Baustein hebt seine Verbindungen hervor und erklärt sie. Ab 1200 px ein Plan mit Leitungen, die nie hinter fremden Kästen laufen, darunter ein senkrechter Strang.
- **Automatisierungen** (`Automations.tsx`, Sprungmarke `#automatisierungen`) ersetzen den Ablauf zum Ausprobieren: Facebook-Poster und Pinterest-Poster in je fünf Stationen, darunter echte, öffentliche Beiträge und Pins mit Datum. Ändert sich an den Postern der Takt oder der Ablauf, muss `AUTOMATIONS` in `content.ts` nachgezogen werden.
- **Creator Studio** (`StudioSteps.tsx`): sieben neue Vorführungen mit den fünf Referenzbildern von Maria, neuen Szenen derselben Figur, freien Szenen, einer Produktion aus vier Clips, dem automatischen Schnitt und dem Editor. „Planen und herunterladen“ entfällt, der Kalender steht als Hinweis beim Editor. Das Beispielvideo hat die Schnittfunktion der Fassung `8b7bb3d` lokal zusammengesetzt. In der Galerie steht bei Maria zuerst das Lachen, dann das Café.
- **Gründer und Kundenstimmen:** Text nach Vorgabe des Inhabers. Drei Stimmen tragen eine neue Beschriftung (`VOICE_LABELS`), erkannt am Anfang des Textes. Führt die Einstellung `home_testimonials` dieselben Namen, kann die Liste entfallen.
- **Bilder hinter einem Klick** (`useImagesAhead` in `media.tsx`): Vorführungen und Pins blieben beim ersten Öffnen kurz leer, weil ihre Bilder erst dann angefordert wurden. Sie kommen jetzt, sobald der Abschnitt zu sehen ist, nachrangig und nicht bei sparsamer Verbindung. Beim Seitenaufruf lädt nichts zusätzlich. Neue Bilder in einer Vorführung gehören auch in die Liste `LATER`, sonst schlägt `images-ahead.test.tsx` an.
- **Sehr schmale Telefone:** Unter 360 px Breite zeigt die untere Leiste die Anfrage nur noch als Zeichen (`premium-home.css`). Vorher überlappten dort drei Beschriftungen, auch schon vor dieser Runde.
- **Ladezeit** (Labor, dieselbe Stunde, Phase 04 und diese Fassung abwechselnd, je fünf Läufe, Median): Erstes Bild, größter Inhalt und Filmstart ohne belegbaren Unterschied, die Spannen überschneiden sich in allen drei Profilen. Blockierzeit am vierfach gebremsten Telefon 1,53 → 1,88 s und 1,59 → 1,82 s, weil die Seite rund 200 Elemente mehr hat. Daten ohne Film 757 → 788 KB am Telefon und 860 → 921 KB am Rechner. Eine erste Messreihe ist verworfen: Ihr Build enthielt offene Änderungen aus dem Arbeitsordner, darunter eine zusätzliche Google-Schrift. Zum Messen nur einen sauberen Stand bauen.
- **Prüfungen:** Vitest 69 von 69, TypeScript 106 Altfehler ohne neue, ESLint 0 Fehler und 16 Hinweise in den berührten Dateien, Produktionsbuild erfolgreich. Auf der Vorschau 212 von 212 Funktionsprüfungen, 39 Breiten von 320 bis 2560 px ohne Überlauf, kleinster Kontrast 4,6 : 1. Geprüft mit Chrome und simulierten Telefonen, nicht auf echten Geräten.
- **Fallstricke:** `inert` kennt React 18 nicht als Angabe mit Typ, es wird als leere Zeichenkette übergeben. Bevor eine Fläche unbedienbar wird, muss der Fokus sie verlassen haben, sonst verliert ihn die Tastatur. Eine Deckkraft unter 1 auf einem Element mit `preserve-3d` hebt die Perspektive seiner Kinder auf: Überblenden deshalb am Fenster selbst, nicht an seinem Halter. Bei `:hover` auf Telefonen bleibt die Farbe nach dem Tippen stehen, deshalb nur mit `@media (hover: hover)`.
- **Offen:** Abnahme, Test auf echten Telefonen und in Safari, eigenes GO für `main`.

## 2026-12-26 (Phase 04, Startseite) — Startseite finalisiert: ein Bewegungskonzept, zehn Projekte, Software zuerst (Vorschauzweig, nicht live)

- **Freigabe:** Finalisierungsauftrag des Inhabers vom 26.12.2026 für die ganze Startseite. `main` bleibt auf `4071b25`, die Vorschau steht auf `cb7a15d`.
- **Bewegungskonzept, gilt für die ganze Seite:** Pro Bildschirm eine dominante Bewegung. Der Film ist Hintergrund: Zuerst steht die Szene für sich, dann kommt genau ein Fenster je Kapitel, steht still und ist vor dem nächsten Schnitt wieder fort (`open` in `content.ts`). Solange es steht, ist der Film abgedunkelt. Creator Studio kommt im Hero ohne Fenster aus. Das RankScout-Fenster des Hero ist am Rechner dasselbe, das in der Projektbühne ankommt, weitere Ansichten desselben Projekts gibt es dort nicht mehr. Kapitelsteuerung und Filmhinweis blenden aus, bevor es über sie wandert (`fade` an `FilmStage`). Große Bühnen sind geneigt, Übersicht und Vorführungen stehen gerade. Alle Ansichten haben denselben Rahmen (`Window.tsx`).
- **Hero:** Dritte Zeile der H1 jetzt „Wir verbinden digitale Systeme“ (vorher „Wir schaffen Sichtbarkeit“). Die Zeile darüber mit Webdesign, KI, SEO und Linz bleibt wegen der Positionen in der Suche, Titel und Beschreibung sind unverändert. Schaltflächen „Projekt besprechen“ und „Unsere Projekte entdecken“ (am Telefon „Projekte entdecken“). Neue Filmfolge am Telefon: Maria, Vulkan, Alpen, Wasserfall, Polarlicht. Dateien `hero-film-v4-*`, weil Medien live vier Stunden im Zwischenspeicher liegen.
- **Projekte** (`Portfolio.tsx`, `PROJECTS` in `content.ts`): RankScout und TierTarif auf der großen Bühne, acht weitere in einer einheitlichen Übersicht nach eigenen Plattformen, individueller Software und Kundenprojekten, dazu interne Systeme ohne Ansicht. Aufgabe, Funktionen, Anteil und Technik stehen im Quelltext, die Einzelheiten klappen auf. Jede Angabe ist am Code, an den Unterlagen oder auf der öffentlichen Seite geprüft. `share` nennt auch, was von anderen kommt. TierTarif ist neu aufgenommen, weil die Seite seit dem 25.12.2026 anders aussieht.
- **`/projekte` und der Fächer der Unterseiten** nutzen dieselben Daten und zeigen jetzt Aufnahmen der echten Seiten statt gestalteter Vorschaubilder.
- **Leistungen** (`Services.tsx`): Software als große Fläche, die drei anderen Bereiche als ruhige Zeilen mit Kompetenzen, Belegen aus den Projekten und den bestehenden Leistungsseiten. Der KI-Ablauf nennt Ausgangslage und angebundenes System je Station.
- **Creator Studio:** ein Abschnitt statt vier. Die sieben Vorführungen, die Galerie der Figuren und die freien Videos bleiben, Figuren und Videos teilen sich eine Fläche mit Umschalter. Die Sprungmarken `#creator` und `#welten` öffnen die passende Ansicht. Laufband der Modelle und Kosten stehen nur noch auf `/creator-studio`.
- **Erster Besuch:** Solange der Einwilligungshinweis offen ist, rückt der Hero-Text auf kurzen Telefonen und am Tablet nach oben (Klasse `dp-ask` auf `html`, gesetzt in `index.html` und von `useRoomForConsent` in `Hero.tsx`). Der Hinweis selbst und die Einwilligungslogik sind unverändert.
- **Ladebild:** Der Film lädt sofort, läuft aber erst los, wenn das Ladebild weg ist (`useBootGone` in `media.tsx`). Vorher lief er unsichtbar darunter an und sprang bei langsamer Datenbank bis zu 5,5 Sekunden weit. Die Zeilen der Überschrift übernehmen die Startzeit ihrer Einblendung aus dem Ladebild (`riseWithBoot` in `HeroCopy.tsx`). Ein beim Aufbau abgelesener Versatz war beim ersten Bild der Seite schon veraltet, die Zeilen rutschten dann bis zu 38 px zurück.
- **Google-Bewertungen:** am 26.12.2026 neu abgelesen (5,0 bei 24), Datum auf der Seite nachgezogen.
- **Entfernt:** Medien aus Phase 02 und 03, die nirgends mehr vorkommen und nie auf `main` waren. Die `hero-reel-*`-Dateien bleiben für zwischengespeicherte Seiten.
- **Ladezeit** (Vorschau, derselbe Server und dieselbe Stunde, Phase 04, Phase 03 und wieder Phase 04 mit je fünf Läufen, Median): an beiden simulierten Telefonen gleichauf, LCP 2,2 s am langsamen Telefon und 2,7 statt 2,8 s mit 4G. Am Rechner LCP 1,7 statt 2,1 s, der Film läuft nach 1,2 statt 1,7 s. Am Telefon 23 statt 32 Anfragen und 773 statt 984 KB ohne Film.
- **Prüfungen:** 64 Tests, Typprüfung mit 106 Altfehlern wie vorher, ESLint in den eigenen Dateien ohne Fehler, 146 von 146 Funktionsprüfungen auf der Vorschau. Ganze Seite in 30 Breiten von 320 bis 2560 px ohne Überlagerung und ohne seitliches Überlaufen.
- **Fallstricke:** Der größte Inhalt (LCP) muss am Rechner der Absatz im Hero bleiben. Chrome zählt ein Element mit seiner Größe beim ersten Zeichnen: Startet ein Fenster größer als dieser Absatz, zählt es als später LCP (3,6 statt 1,4 s). Deshalb beginnen die Fenster auf großen Bildschirmen tiefer im Raum (`--from` in `premium-v5.css`). Lange deutsche Wörter („Suchmaschinenoptimierung“) laufen aus schmalen Spalten, ohne dass die Seite breiter wird; das findet nur eine Prüfung Feld für Feld. Prüfläufe nicht gleichzeitig starten, unter Last stürzt der Prüfbrowser ab oder misst die Schrift, bevor sie da ist. Ladezeiten verschiedener Tage nicht vergleichen: Dieselbe Fassung zeigte das erste Bild am Telefon mit 4G einmal nach 0,9 und am nächsten Tag nach 2,8 s.
- **Offen:** Abnahme, Test auf echten Telefonen und in Safari, Freigabe der neuen Referenzen, eigenes GO für `main`.

## 2026-12-26 (Phase 03, Startseite) — Startseite fertiggestellt: Projektbühne, vier Bereiche, Vorführungen (Vorschauzweig, nicht live)

- **Freigabe:** Hero grundsätzlich freigegeben, mit Korrekturen; dazu der Umbau der restlichen Startseite nach dem Seitenkonzept aus Phase 01b. `main` bleibt auf `4071b25`, die Vorschau steht auf `3b0dc59`.
- **Hero-Korrekturen:** Am Telefon beginnt der Film mit der lachenden Maria (Kapitel Creator Studio zuerst, am Rechner weiter RankScout). Bei Vulkanflug und Alpenflug treten die Projektfenster zuerst ab (`open` in `content.ts`), danach fährt das Fenster der Plattform herein. Die Filmdateien heißen jetzt `hero-film-hoch` und `hero-film-quer`, damit niemand eine zwischengespeicherte alte Fassung sieht; sie entstehen mit `scripts/hero-reel.sh`.
- **Projektbühne** (`Platforms.tsx`, `premium-stage.css`) direkt nach dem Hero: RankScout und TierTarif je in einem eigenen Raum, Creator Studio, Pudel Schulz und Sternencode als Karten. Am Rechner wandert das RankScout-Fenster beim Scrollen aus dem Hero an seinen Platz (`Hero.tsx`, `useDock`), am Telefon bauen sich die Teile im Raum auf.
- **Leistungen** (`Services.tsx`): vier Bereiche, individuelle Software zuerst; Software und Webdesign mit echten Projektansichten, KI und SEO schematisch; darunter ein Beispielablauf, der auf die Freigabe wartet (als Beispiel mit erfundenen Daten gekennzeichnet).
- **Creator Studio:** Die sieben klickbaren Vorführungen stehen jetzt auch auf der Startseite und ersetzen die vier Textschritte. „Kosten im Blick“ steht nur noch auf `/creator-studio`. Kundenarbeit und Kundenstimmen sind von den eigenen Plattformen getrennt (`#kunden`).
- **TierTarif richtiggestellt:** Der Text sprach von einem eigenen Rechner. Laut tiertarif.com liefert ihn ein externer Anbieter, das steht jetzt auch so da.
- **Einwilligungshinweis:** am Telefon 165 statt 411 px hoch, beide Entscheidungen gleich groß, „Einstellungen“ als Schaltfläche im Text. Dabei gefunden und behoben: Der Hinweis lag über dem eigenen Einstellungsdialog und verdeckte dort „Auswahl speichern“ und den Schalter für Marketing.
- **Lesbarkeit:** Orange auf hellem Grund ist etwas dunkler (`--pm-orange` in `.pm-light`), weil es mit 4,0 : 1 zu schwach war. Das gilt auch für helle Abschnitte der Unterseiten. Umlautpunkte in zwei mehrzeiligen Überschriften der Startseite stoßen nicht mehr an die Zeile darüber.
- **Ladezeit:** Aus `premium-home.css` sind 239 Regeln früherer Startseiten entfernt (14 Seiten in zwei Größen Element für Element verglichen, keine Abweichung). Die Seite baut sich nach dem Einstieg in zwei Teilen auf. Drei Teile waren schlechter: Der erste war fertig, bevor der Film loslief, und schob den Filmstart am 4G-Telefon um 0,3 s hinaus. Im Labor gegen Phase 02 (HTTP/2, je sechs Läufe, Median): erste Filmsekunde am langsamen Telefon nach 5,59 statt 6,17 s, am 4G-Telefon 3,03 statt 3,02 s, am Rechner 2,32 statt 2,20 s (innerhalb der Streuung); bedienbar unverändert; Blockierzeit am Telefon 6 bis 10 % höher, 59 KB mehr Daten ohne Film.
- **`loading="lazy"` immer vor `src` schreiben:** React setzt die Angaben in dieser Reihenfolge. Steht `src` zuerst, lädt Chrome ein Bild sofort, sobald seine Adresse ein zweites Mal auf der Seite vorkommt, auch weit unterhalb des Bildschirms. Solche Bilder teilten sich die Leitung mit dem Film, der dadurch am langsamen Telefon rund eine Sekunde später anlief. Ein Test (`lazy-images.test.ts`) hält die Reihenfolge fest. Verworfen: die Bilder per Klasse am `body` zurückhalten, bis der Film Vorrat hat (brachte zusätzlich nichts).
- **Prüfungen:** 58 Tests, Typprüfung mit 106 Altfehlern wie vorher, ESLint ohne Fehler, 77 von 77 Funktionsprüfungen auf der Vorschau, 17 Größen im Hero und 19 Größen darunter.
- **Fallstricke:** Ein eigener kleiner Server, der `index.html` im Speicher hält, zeigt nach einem neuen Bau eine leere Seite. Die Fläche von TierTarif braucht am Rechner `z-index: 4`, sonst fällt der Schatten der RankScout-Teile auf sie. Ladezeiten nie parallel und immer über HTTP/2 messen: Über HTTP/1.1 fiel der Bilderfehler kaum auf.
- **Offen:** Abnahme durch Markus und Leila, Test auf echten Telefonen und in Safari, eigenes GO für `main`. „So ist es gebaut“ je Plattform fehlt, weil dafür belegte Angaben von Markus nötig sind. Die Unterseiten zeigen weiter die alten Bilder.

## 2026-12-25 (Phase 02, Hero) — Eigene Plattformen als Fenster im Hero-Film (Vorschauzweig, nicht live)

- **Freigabe:** Variante 1 „Systeme im Film“ aus Phase 01b, vom Inhaber freigegeben. Umfang nur der Einstieg der Startseite, `main` bleibt auf `4071b25`.
- **Änderung:** Der Film hat fünf Kapitel, je eines für eine eigene Plattform (RankScout, TierTarif, Creator Studio, Pudel Schulz, Sternencode). Davor stehen deren echte Ansichten als Fenster im Raum (`HeroSystems.tsx`, CSS-Perspektive, keine neue Abhängigkeit). Im Kapitel von Creator Studio füllen drei Szenen mit KI-Figuren die Bühne, die Fenster treten zur Seite. Texte, Zeiten und Bilder stehen in `content.ts`; der Film entsteht mit `scripts/hero-reel.sh` aus vorhandenen Clips.
- **Derselbe Text an zwei Stellen:** `HeroCopy.tsx` und das Ladebild in `index.html`. Wer den Einstieg ändert, ändert beide; `src/test/boot-hero.test.tsx` vergleicht sie.
- **Ladebild:** Dort lädt nur die Schrift der Überschrift, der Rest steht in gleich breiten Ersatzschriften. Mit den beiden anderen Schriften kam das Skript der Seite im Labor am langsamen Telefon rund 0,4 s später an.
- **Fallstrick framer-motion:** `useTransform` mit Wertepaaren für `opacity` nutzt in Chrome eine Zeitleiste des Browsers. Fehlt das Zielelement beim Aufbau, misst sie über die ganze Seite. Der Hero-Text blendete deshalb beim Scrollen kaum aus (auch in der Live-Fassung). Behoben mit einer Funktion statt Wertepaaren.
- **Geprüft:** 47 Funktionsprüfungen auf der Vorschau (Kapitel, Pause, Tastatur, Maus, Scrollen, gesperrter Autostart, reduzierte Bewegung, Datensparmodus), elf Bildschirmgrößen, 50 Tests, Typprüfung unverändert 106 Altfehler, Build grün. Seitenkopf, H1, alle H2 und die zehn übrigen Abschnitte der Startseite sind gleich geblieben. Ladezeit auf der Vorschau, Median, langsames Telefon: größter Inhalt 4,03 auf 2,18 s, Film läuft 5,75 auf 5,21 s, bedienbar unverändert 3,92 s.
- **Vorschau:** Die Vorschau-App steht auf `6defb03`, vorher auf `dc029c4` (Weg zurück).
- **Offen:** Durchsicht und Freigabe; Test auf einem echten Telefon; der Übergang der Fenster in die Projektbühne gehört zum nächsten Abschnitt; das Fenster von Creator Studio zeigt die Oberfläche der Fassung `8b7bb3d`, lokal dargestellt, und lässt sich durch eine Aufnahme aus der App ersetzen; der Einwilligungshinweis verdeckt am Telefon beim ersten Besuch den Hero-Text (bestand schon vorher). Die alten `hero-reel-*`-Dateien bleiben: Das mobile Menü nutzt das Standbild, zwischengespeicherte Seiten die Filme.

## 2026-11-28 (Wartungsmodus) — Angemeldete Verwalter sehen die Seite trotz Wartungsmodus (live seit dem Abend, main = 4071b25)

- **Anlass:** Der Inhaber hat den Wartungsmodus eingeschaltet und kam als angemeldeter Admin selbst nicht mehr auf die öffentliche Seite.
- **Ursache:** Die Sperre in `App.tsx` prüfte nur die Adresse (Verwaltung, Anmeldung, Passwort setzen, Vorschau, lokaler Rechner), nie die Anmeldung.
- **Änderung:** `src/lib/maintenance.ts`: Plattform-Admins und Personen mit einer Rolle für genau diese Site sehen die Seite weiter. Solange die Anmeldung geprüft wird, erscheint das Ladebild, damit Besucher die Seite nie kurz sehen. Besucher sehen unverändert den Wartungsbildschirm.
- **Geprüft:** 47 Tests bestanden (fünf neue zur Regel), Typprüfung unverändert 106 Altfehler, Build grün. Nach der Veröffentlichung live (Bundle `index-C-zr9nxM.js`): ohne Anmeldung Wartungsbildschirm auf `/` und `/seo`, `/login` erreichbar; im angemeldeten Browser des Inhabers ist die Startseite zu sehen.
- **Hinweis:** Im Wartungsmodus bekommen auch Suchmaschinen den Wartungsbildschirm, mit Status 200 und `index,follow` (am 28.11.2026 so abgerufen). Das ändert diese Korrektur nicht.

## 2026-11-28 (Dachmarke live) — Überarbeitete Website veröffentlicht

- **Freigabe:** GO des Inhabers für den Vorschau-Stand `dc029c4`. Damit sind die beiden Einträge darunter („Feinschliff“ und „Dachmarke“) live.
- **Ablauf:** `main` per Fast-Forward von `63ea89d` auf `dc029c4`, Coolify hat die Live-App neu gebaut (Bundle `index-Cc2jJnS5.js`). Keine neue Migration. Sitemap-Funktion über das Supabase-Dashboard eingespielt (Inhalt per Prüfsumme gleich mit dem Repo). Cloudflare musste nicht geleert werden: Der Abruf ohne Zusatz lieferte sofort den neuen Bau.
- **Geprüft von außen:** elf Seiten mit 200, erwartetem Titel (höchstens 58 Zeichen), Beschreibung (höchstens 155 Zeichen), Canonical auf die eigene Adresse und `index,follow` im Abruf als Suchmaschine; `/forum` und `/login` mit `noindex`; Sitemap mit 13 Adressen (elf Seiten, Impressum, Datenschutz), ohne Forum, AGB und Verwaltung; alle internen Verweise der ausgelieferten Seiten erreichbar; Weiterleitungen von www und http; Video `206 video/mp4` von der Medienadresse; die drei alten Standortseiten unverändert erreichbar.
- **Geprüft im Browser auf der Live-Domain:** neuer Einstieg, vier Bereiche, fünf Kundenstimmen, Google-Bewertungen, keine Preistabelle auf Startseite und Produktseite, Titel bleibt beim Verlassen des Tabs stehen, Cookie-Einstellungen öffnen sich, leeres Formular wird nicht angenommen, Häkchen mit dem neuen Text, `/admin` leitet auf `/login`, 375 px ohne Querscrollen. Das Formular wurde diesmal nicht abgeschickt; der Speicher- und Mailweg ist seit dem Test vom Vormittag unverändert.
- **Bekannt, nicht Teil dieser Veröffentlichung:** Im Abruf als Suchmaschine übernimmt die vorab erzeugte Fassung angehängte Adresszusätze in den Canonical (`/seo?x=1` nennt sich selbst); im Browser und bei Adressen ohne Zusatz ist der Canonical richtig. Das Verhalten liegt im Prerender-Dienst und bestand schon vorher.
- **Preise:** Die Preistabelle von Creator Studio bleibt ausgeblendet (`VITE_STUDIO_PRICING_RELEASED` ist nirgends gesetzt). Zugang zum Piloten nur auf Anfrage.

## 2026-11-28 (Feinschliff) — Redaktionelle Korrekturen nach der Durchsicht der Vorschau (seit dem Abend live, siehe oben)

- **Anlass:** Rückmeldung nach der Durchsicht: Ausrichtung und Seitenstruktur bleiben, die Texte sollen kürzer, hochwertiger und ohne umgangssprachliche Wendungen sein.
- **Texte:** Einstieg ohne rechtfertigenden Satz. Die vier Bereiche nennen zuerst den Nutzen für das Unternehmen (als Ziel der Arbeit, nicht als zugesagtes Ergebnis). Umgangssprachliche Wendungen auf Startseite, Leistungsseiten, Produktseite, Referenzen und Kontakt ersetzt. Überschriften von `/webentwicklung`, `/seo` und `/ki-automatisierung` nennen jetzt das Thema der Seite. Gründertext neu gefasst, ohne Wiederholungen. Seitentitel und Beschreibungen sind bis auf die Beschreibung von `/projekte` unverändert, der Bezug der Startseite auf Webdesign, SEO und Linz bleibt.
- **Preise:** Die Preistabelle von Creator Studio erscheint erst mit der Bau-Variable `VITE_STUDIO_PRICING_RELEASED=true`, auch auf der Vorschau. Ohne sie steht überall der Kostenabschnitt ohne Preise, und die Preisliste wird nicht abgefragt. Die Preislogik in `Pricing.tsx` ist unverändert.
- **Creator Studio, gegen den Projektstatus des Studios geprüft:** „Musik“ heißt jetzt „eigene Musik“ (Musikbibliothek mit eigenen Songs). Das direkte Veröffentlichen auf Instagram steht als „in Vorbereitung“ (gebaut, aber noch nie gegen das echte Instagram gelaufen). Kein Hinweis mehr auf Produktvideos bei freien Videos. Ausgabengrenzen als feste Grenzen beschrieben, nicht als frei einstellbar.
- **Branchenhinweis:** auch auf `/leistungen` und `/webdesign` entfernt, samt der Frage dazu.
- **Kundenstimmen:** Unter den Kundenprojekten stehen die Kundenstimmen aus der Verwaltung der Website, in derselben Rangfolge wie auf der früheren Startseite: sichtbare Einträge des Bereichs „Testimonials“, sonst die Einstellung `home_testimonials` (derzeit fünf Einträge). Nichts davon steht im Code.
- **Titel im Browser-Tab:** Die „Tab-Retention“ (wechselnde Titel, sobald jemand den Tab verlässt) war eine bewusst gebaute, in den Einstellungen eingeschaltete Funktion. Sie ist entfernt, samt ihrem Block in der Verwaltung; die beiden Datenbankfelder bleiben und werden nicht mehr ausgewertet.
- **Kontaktformular:** Das Häkchen verlangte eine Einwilligung, die Datenschutzerklärung (Abschnitt 9.3) stützt die Bearbeitung aber auf vorvertragliche Maßnahmen und berechtigtes Interesse. Das Häkchen bestätigt jetzt nur die Kenntnisnahme der Datenschutzerklärung.
- **Geprüft:** 42 Tests bestanden, Typprüfung 106 Altfehler (zwei entfielen mit dem entfernten Block der Verwaltung, kein neuer), Build grün; lokal am Rechner und bei 375 px gelesen.
- **Offen:** Freigabe der Vorschau; Kundenprojekte mit Bild (zum Beispiel aus den Kundenstimmen) nur mit Zustimmung der Kunden.

## 2026-11-28 (Dachmarke) — Startseite und Leistungsseiten neu ausgerichtet (Vorschauzweig, nicht live)

- **Anlass:** Entscheidung des Inhabers: Digital-Perfect ist die Dachmarke, Creator Studio das eigene Vorzeigeprodukt. Vier Bereiche: Webdesign/Webentwicklung/Software, SEO/Local SEO/KI-Sichtbarkeit, KI-Automatisierung/KI-Agenten, eigene Software. Anrede bleibt beim Du. Keine pauschalen Zusagen zu Festpreisen, Code-Eigentum oder Abrechnung, keine öffentlichen Preise.
- **Startseite:** Einstieg „Wir entwickeln. Wir automatisieren. Wir schaffen Sichtbarkeit.“ (Film bleibt), danach vier Bereiche, Creator Studio (Kurzvorstellung, KI-Modelle, vier Schritte, Galerie, freie Videos, Kostenkontrolle), Referenzen in zwei Gruppen, Gründer, Kontakt. Entfernt: Bilderring, Terminal, Branchenhinweis, Dollarbeträge (die Beträge auch auf der Produktseite).
- **Seiten:** neu `/webentwicklung`, `/seo`, `/ki-automatisierung`; überarbeitet `/webdesign`, `/leistungen`, `/creator-studio`, `/projekte` (heißt jetzt „Referenzen“, Adresse bleibt), `/kontakt`. Sitemap-Liste in `generate-sitemap` mitgezogen (Funktion muss beim Livegang neu eingespielt werden).
- **SEO-Sicherheit:** Laut Search Console (27.05.–26.11.2026, nur Adresse `/`) steht die Startseite für „webdesign linz“ auf Position 10,0, „webdesigner linz“ 7,6, „webdesign agentur linz“ 8,1, „seo agentur linz“ 19,5. Deshalb behält sie diese Begriffe: Titel „Webdesign, SEO & KI Agentur Linz | Digital-Perfect“, Zeile über der Überschrift und Text nennen Webdesign, SEO und Linz. `/webdesign` zielt auf „Website erstellen lassen“, `/seo` auf Betreuung und Local SEO. Die drei alten Standortseiten sind nicht angefasst.
- **Vertrauen:** Google-Unternehmensprofil, abgelesen am 28.11.2026: 5,0 Sterne bei 24 Bewertungen. Die Seite nennt Summe und Datum und verlinkt das Profil, sie zitiert keine einzelnen Bewertungen (`GOOGLE_PROFILE` in `content.ts`, von Hand nachzuziehen). Eigene Plattformen: Creator Studio, RankScout, Tiertarif, Pudel Schulz, Sternencode; Kundenprojekt: Kraftstamm.
- **Forum:** `/forum` und die Themen-Seiten tragen `noindex`, die Funktion bleibt.
- **Geprüft:** 41 Tests bestanden, Typprüfung unverändert 108 Altfehler, Build grün; lokal am Rechner und bei 375 px gelesen (Startseite, drei neue Seiten, Referenzen), kein Querscrollen.
- **Offen:** Freigabe der Vorschau; im Google-Profil steht eine andere Telefonnummer als im Impressum; weitere Kundenprojekte nur mit Zustimmung der Kunden.

## 2026-11-28 (Livegang) — Neue Website ist öffentlich

- **Freigabe:** GO des Inhabers am 28.11.2026.
- **Ablauf:** `main` per Fast-Forward auf `63ea89d`; Coolify hat die Live-App und den Prerender-Dienst neu gebaut (Bundle `index-CF5aV6My.js`). An der Live-App: Domain `https://media.digital-perfect.com/media`, Pfade bleiben unverändert, Bau-Variable `VITE_MEDIA_ORIGIN`. Impressum und Datenschutzerklärung stehen in `legal_pages` der Standard-Site (über den SQL Editor, weil in der Verwaltung keine Anmeldung bestand). Sitemap-Funktion über das Supabase-Dashboard eingespielt (die CLI-Anmeldung hat für dieses Projekt keine Rechte). Wartungsmodus aus, Cloudflare-Cache geleert.
- **Geprüft von außen:** alle Seiten 200, Weiterleitungen von www und http, robots.txt, Sitemap mit zehn Adressen (ohne `/agb`, dort steht noch kein Text), Abruf als Suchmaschine mit `index,follow`, KI-Crawler 200, Videos als `video/mp4` direkt vom Server, Cookie-Auswahl, Rechtsseiten, Mobilansicht ohne Querscrollen, Formular mit Testanfrage (gespeichert, Mailfunktion antwortete 200, Testzeile danach gelöscht), `/admin` leitet ohne Anmeldung auf `/login`.
- **Bekannt:** Unter `media.digital-perfect.com/media/…` liefert der Server für nicht vorhandene Dateien die leere Seitenhülle (`index.html`) aus; alles außerhalb von `/media` ist nicht erreichbar. `/agb` zeigt weiter den Hinweis ohne Text. Browser mit alter Startseite im Zwischenspeicher sehen sie, bis ihr Zwischenspeicher abläuft.

## 2026-11-28 (Abend) — Speicherfristen als tägliche Aufgabe in der Datenbank (eingespielt, Löschen noch aus)

- **Anlass:** Der Inhaber will die festgelegten Speicherfristen automatisch einhalten, ohne neue Dienste und ohne neue Verwaltungsoberfläche.
- **Änderung:** Migration `20261128150000_data_retention.sql`: Supabase Cron (`pg_cron`), Aufgabe `dp-data-retention` täglich 03:23 UTC, Funktion `run_data_retention()`. Seitenaufrufe 14 Monate; Anfragen mit Status `new` 6 Monate nach Eingang; Konten ohne Rolle und ohne Anmeldung seit 24 Monaten werden am Monatsersten nur gezählt, nie automatisch gelöscht (21 Tabellen hängen an den Konten). Protokoll `data_retention_log` nur mit Zahlen.
- **Schutz:** `data_retention_settings.deletion_enabled` steht auf `false`: Die Aufgabe zählt, löscht aber nichts. `hold_created_before` hält alles zurück, was vor dem Einspielen entstanden ist (Beweissicherung), bis die Sperre aufgehoben wird. Eine Anfrage, aus der ein Vertrag wurde, bleibt mit jedem anderen Status als `new` erhalten. Beide Tabellen ohne Zugriff für `anon` und `authenticated`.
- **Stand:** In der Live-Datenbank eingespielt und einmal im Zählmodus ausgeführt (kein Fehler, Bestand unverändert). Der Löschpfad ist nicht mit echten Daten erprobt; heute wäre nichts fällig.
- **Nachtrag (Entscheidung des Inhabers):** Migration `20261128170000_data_retention_per_category.sql`: ein Schalter je Kategorie. Seitenaufrufe werden gelöscht (`page_views_deletion_enabled = true`), Anfragen und Konten werden weiter nur gezählt, die Sperre bleibt. Der Löschpfad ist mit drei Testzeilen in einer zurückgerollten Transaktion geprüft: gesperrte Zeile blieb, fällige wurde gelöscht, frische blieb, Anfragen unverändert. Das Zugriffsprotokoll des Webservers bleibt unverändert.

## 2026-11-28 (spät) — Nettopreise und Seiten für die Rechtstexte von Creator Studio (lokal committet, nicht gepusht)

- **Anlass:** Entscheidungen des Inhabers vom 28.11.: Die Preise von Creator Studio sind Nettopreise zuzüglich 20 % Umsatzsteuer; die Rechtstexte des Studios werden zentral auf dieser Website veröffentlicht und im Studio verlinkt.
- **Änderung:** Die Preisliste sagt „zzgl. 20 % USt“ (`Pricing.tsx`). Fünf neue Rechtsseiten unter `/creator-studio/impressum`, `/datenschutz`, `/agb`, `/ki-nutzungsbedingungen` und `/auftragsverarbeitung` (`src/pages/StudioLegal.tsx`, `STUDIO_LEGAL_PATHS` in `useLegalPages.ts`); ihre Texte kommen wie bisher aus „Recht & SEO“, wo es dafür fünf weitere Reiter gibt. Die Sperre gegen Entwürfe erkennt jetzt auch die Vermerke der Studio-Entwürfe (`[FEHLT: …]`, `[ANWALT: …]`, `[BETREIBER: …]`, `[STEUER: …]`), in der Website und in der Sitemap-Funktion.
- **Datenbank:** Neue Migration `20261128120000_legal_pages_studio_slugs.sql` (die Tabelle `legal_pages` lässt fünf weitere Slugs zu, bestehende Zeilen bleiben). Sie ist nicht eingespielt. Ohne sie zeigen die neuen Seiten den Hinweis „noch nicht veröffentlicht“, und das Speichern der neuen Reiter schlägt fehl; die bestehenden Rechtsseiten sind davon nicht berührt.
- **Geprüft:** 41 Tests bestanden, Typprüfung unverändert 108 Altfehler, Build grün.

## 2026-11-28 — Go-live-Vorbereitung: nur Geschäftskunden, robots.txt (Vorschauzweig, nicht live)

- **Anlass:** Entscheidung des Inhabers vom 28.11.: Digital-Perfect und Creator Studio richten sich zunächst ausschließlich an Geschäftskunden; der Livegang läuft in zwei Stufen (erst die Website mit Zugang auf Anfrage, dann der Verkauf im Studio). KI-Crawler sollen die öffentlichen Seiten lesen dürfen.
- **Änderung:** Anfrageformular (`Shell.tsx`): Feld „Unternehmen oder selbstständige Tätigkeit“ ist Pflicht; ein Satz im Formular, in der Fußzeile, in der Antwort „Wie bekomme ich Zugang?“ und unter der Preisliste nennt die Zielgruppe. Zwei Sätze, die auf einen „Abschnitt Preise“ verwiesen, den es ohne Preisliste des Studios nicht gibt, lauten jetzt „Tarife und Preise bekommst du mit deiner Anfrage“ (`content.ts`, `pages.ts`). `public/robots.txt` enthält nur noch die eigenen Regeln: alles Öffentliche frei, `/admin`, `/login`, `/set-password`, `/dashboard`, `/auth` gesperrt; der kopierte Cloudflare-Block mit den Sperren für KI-Crawler ist entfernt.
- **Wartungsmodus:** Er ist seit einem Zeitpunkt nach dem 17.11. in der Verwaltung eingeschaltet und verdeckte auch den lokalen Rechner und damit die Vorschau. `src/App.tsx` nimmt jetzt die geschützte Vorschau (`preview.…`) und den lokalen Rechner aus; die öffentliche Adresse bleibt verdeckt, bis der Inhaber den Schalter ausschaltet. Ohne Ausschalten bleibt auch die neue Seite nach dem Livegang verdeckt.
- **Medienadresse für Videos:** Die Videos können von einer eigenen Adresse kommen (`VITE_MEDIA_ORIGIN`, nur https ohne Pfad; `mediaOrigin` in `content.ts`, Test `src/test/media-origin.test.ts`). Grund: Die Bedingungen des CDN-Anbieters verlangen für Videos einen eigenen Auslieferungsweg. Ohne gesetzten Wert ändert sich nichts; Bilder bleiben immer bei der Seite. Die Adresse selbst (DNS, Zuordnung zur App) ist noch nicht eingerichtet.
- **Geprüft:** 39 Tests bestanden, Typprüfung unverändert 108 Altfehler, Build grün; lokal im Browser gelesen (Pflichtfeld, vier Zeilen im Formularkasten, Fußzeile, Antwort zum Zugang, kein Wartungsbildschirm).
- **Offen:** Die Sperre der KI-Crawler wirkt heute in Cloudflare selbst (verwaltete robots.txt und Bot-Sperre) und muss dort vom Inhaber ausgeschaltet werden; die Datei im Repository allein ändert das nicht. Die Texte der Rechtsseiten kommen weiter aus der Verwaltung und sind noch nicht eingetragen. `main` und live sind unverändert.

## 2026-11-17 — Anmeldeseite ohne Registrierung (Vorschauzweig, nicht live)

- **Anlass:** Der Inhaber hat die öffentliche Registrierung im Supabase-Projekt ausgeschaltet (von außen gelesen: `disable_signup: true`). Kein Angebot der Website braucht ein selbst angelegtes Konto; Konten der Verwaltung entstehen auf Einladung (`invite-tenant-user`), das Passwort wird unter `/set-password` gesetzt.
- **Änderung:** `src/pages/Login.tsx` zeigt nur noch die Anmeldung. Der Umschalter „Noch kein Account? Registrieren“ und der Registrierungszweig sind entfernt. Anmeldung, Einladung und `/set-password` sind unverändert; `signUp` im Hook `useAuth` bleibt stehen, wird aber nicht mehr aufgerufen.
- **Geprüft:** neuer Test `src/pages/Login.test.tsx` (nur Anmeldung sichtbar, Registrierung wird nie aufgerufen), 37 Tests bestanden, Typprüfung unverändert 108 Altfehler, Lint ohne Befund, Seite im Browser gelesen (ein Knopf „Anmelden“).
- **Stand:** nur auf dem Vorschauzweig committet. Die Vorschau selbst läuft weiter auf `25bd626`, `main` und live sind unverändert.

---

## 2026-11-16 — Livegang Teil 1 von 2: env-Datei aus dem Repository, Fußzeile ohne AGB-Link, Stand für die Veröffentlichung (auf der Vorschau, live unverändert)

- **Auftrag (Inhaber):** Sicherheit und Blocker vor dem Livegang beseitigen, keine neuen Funktionen. Noch kein Merge nach `main`, kein produktiver Deploy.
- **env-Datei:** `.env` wird nicht mehr von Git verfolgt (Commit `754bd70`); die lokale Datei bleibt. Geprüft am 16.11.: Jeder Schlüssel, der je in einer Fassung der Datei stand, wird vom ausstellenden Dienst abgelehnt. Der Verlauf wird nicht umgeschrieben (kein Force-Push); was einmal öffentlich war, gilt als bekannt und ist ersetzt oder zu ersetzen. Einzelheiten stehen im lokalen Vorfallsprotokoll, nicht hier.
- **Build ohne env-Datei:** `vite.config.ts` trägt die öffentliche Adresse des Supabase-Projekts als Vorgabe (sie steht ohnehin in jedem Bundle). Reihenfolge: Umgebung des Hosters, lokale env-Datei, Vorgabe. Der öffentliche Schlüssel hat bewusst keine Vorgabe und kommt wie bisher aus der Umgebung des Hosters. Damit braucht der Server keine neue Variable. Belegt mit einem Build aus einem Export ohne jede env-Datei: Adresse und Schlüssel sind in `index.html` und im Bundle eingesetzt, die Seite holt ihre Daten (6 Abrufe, alle 200), Handy-Ablauf mit und ohne Autoplay bestanden.
- **Sperre gegen Wiederholung:** `scripts/security/check-secrets.mjs` weist env-Dateien, privilegierte Schlüssel und echte Werte in Vorlagen (`*.example`) ab. Es läuft als Pre-Commit-Hook (`.githooks/pre-commit`, je Arbeitskopie einmal einschalten: `git config core.hooksPath .githooks`) und als Test in `npm test` (`src/test/repo-secrets.test.ts`). `.gitignore` kennt zusätzlich `.dev.vars`. Die Vorlage `prerender-service/.env.example` enthält nur noch einen Platzhalter, neu ist `.env.example` im Hauptordner.
- **Achtung beim Zusammenführen:** In einer Arbeitskopie, in der `.env` noch verfolgt ist (zum Beispiel ein ausgechecktes `main`), löscht Git die Datei beim Wechsel auf diesen Stand. Vorher sichern. `main` deshalb ohne Auschecken vorziehen (`git push origin <Zweig>:main`).
- **Fußzeile:** Der Link „AGB“ steht nur noch dort, wenn die AGB-Seite einen echten, veröffentlichten Text hat (gleiche Sperre wie auf der Seite selbst, `withoutUnpublishedTerms` in `useLegalPages.ts`, Commit `db7dede`). Impressum und Datenschutz bleiben immer verlinkt. Die Abfrage läuft erst, wenn die Fußzeile in die Nähe des Bildes kommt.
- **Rechtstexte:** Einsetzfassungen für Impressum und Datenschutzerklärung liegen außerhalb des Repositorys (Ordner der Rechtstexte, `Website-Livegang`). Sie sind Entwürfe, nicht anwaltlich geprüft, und enthalten offene Platzhalter; die Sperre der Website zeigt sie deshalb nicht an. Die Verwaltung „Recht & SEO“ nimmt Überschriften, Absätze, Listen und Links an, keine Tabellen.
- **Kontaktformular:** Speicherung in `leads` und Benachrichtigung (Auslöser in der Datenbank, Funktion `send-lead-email`, Versand über Resend) am Code geprüft, kein Fehler gefunden. Die Funktion ist eingespielt (405 auf GET, 401 ohne Kennwort). Offen ist nur ein echter Zustelltest mit dem neuen Formular.
- **Stand für Teil 2:** Zweig 43 Commits vor `main`, 0 zurück (Fast-Forward). Keine neuen Migrationen. An den eingespielten Funktionen weicht nur `generate-sitemap` ab. 35 Tests bestanden, Typprüfung unverändert 108 Altfehler, Lint der geänderten Dateien ohne Befund.
- **Vorschau (16.11. abends, nach Freigabe des Inhabers):** `origin design/premium-home` steht auf `25bd626`, die Vorschau läuft auf diesem Commit (Bundle `index-BvsqYWEu.js`). Der erste Neubau scheiterte: Der Build-Befehl der Vorschau-App in Coolify lautete noch `sed -i /SERVICE_ROLE_KEY/d .env && bun run build` und brach ohne `.env` ab; die alte Fassung lief weiter. Mit Freigabe auf `bun run build` geändert, danach baute die Vorschau. Die Live-App hat bereits `bun run build` (gelesen, nicht geändert). Online geprüft: Datenabrufe ohne Fehler, Fußzeile ohne AGB-Link, Handy-Ablauf mit und ohne Autoplay, Bilderring in sechs Breiten. Das Token des Prerender-Dienstes hat der Inhaber am selben Tag ersetzt; geprüft von außen.
- **Für Teil 2 zu beachten:** Suchmaschinen erhalten die Live-Seite vorab erzeugt über den Cloudflare Worker und den Prerender-Dienst, mit einer Woche Cache. Nach dem Livegang den Cache leeren und die neue Seite als Suchmaschine abrufen. Ein Push auf `main` baut auch die Prerender-App neu.

## 2026-11-16 — Startseite am iPhone: ein durchgehender Hero-Film, Start nach Ablehnung, Galerie zum Wischen, Ring mit Namen und Videos (nur Vorschau)

- **Anlass (Inhaber, Test der Vorschau am eigenen iPhone):** Im Hero wiederholt sich ein Film endlos, statt zum nächsten zu wechseln. Die Videos beginnen erst nach einer Berührung, die Seite wirkt eingefroren. In der Galerie startet das erste Video nicht von selbst, erst das nächste nach dem Blättern; die Karte soll sich wischen lassen. Im Bilderring: Text „4 Creator, 16 Szenen, ein Studio“, die Namen der Figuren, und wenn es die Telefone nicht belastet, laufende Videos.
- **Ursache 1, belegt am Code:** Seit dem 15.11. wechselte der Hero nur, wenn der nächste Film „abspielbereit“ gemeldet war, und ließ sonst den laufenden noch einmal laufen. Safari auf dem iPhone lädt ein Video aber erst, wenn es abgespielt wird; ein wartender Film meldet dort nie „abspielbereit“. Der laufende Film wiederholte sich deshalb endlos. Das war ein Fehler der Änderung vom 15.11.
- **Ursache 2, belegt am Code, Auslöser am Gerät nicht belegt:** Ein Clip, dessen Start der Browser ablehnt, versuchte es nie wieder; nur der Hero wartete auf eine Berührung. Das Muster am Gerät des Inhabers (Start erst nach Berührung; ein Video, das nach einem Tipp entsteht, läuft) passt zu einem Browser, der Autoplay ohne Berührung ablehnt. Der Stromsparmodus war es nicht (Akkusymbol im Bildschirmfoto weiß, nicht gelb). Mögliche Auslöser, nicht geprüft: Datensparmodus des Netzes, die Bedienungshilfe „Videovorschauen automatisch wiedergeben“ aus, ein warmes Gerät. Eine Website kann das nicht aufheben, nur sauber damit umgehen.
- **Hero:** Die fünf Filme liegen je Format als ein durchgehender Film vor (`hero-reel-tall.mp4` 3,5 MB, 30,3 s; `hero-reel-wide.mp4` 4,9 MB, 34,6 s), die Überblendungen sind eingerechnet, das Ende blendet auf den Anfang zurück (Schleife ohne Sprung). Ein Video-Element, ein Abruf, kein Wechsel zwischen Dateien. Titel und Fortschritt liest die Bühne aus der Abspielzeit, die Auswahl springt an die Stelle (dort liegen Schlüsselbilder). Erzeugt mit `scripts/hero-reel.sh`; die Zeiten in `content.ts` folgen aus den Bildzahlen dort. Das Standbild ist das erste Bild des Films (`hero-reel-*.webp`), auch im Ladebild von `index.html`. Die fünfzehn Einzeldateien der alten Hero-Filme sind entfernt.
- **Abspielen, eine Stelle für alle Videos (`media.tsx`):** Kein `autoplay`-Attribut mehr (Safari hält solche Videos nach eigenen Regeln an, das vertrug sich nicht mit der Steuerung der Seite), der Hero startet sofort beim Aufbau. Lehnt der Browser einen Start ab, startet die nächste Berührung alle wartenden Videos, noch während die Berührung läuft. Clips und Ringkarten nehmen ihr Video-Element aus einem Vorrat; nach der ersten Berührung liegen dort freie Elemente, und jeder spätere Clip läuft ohne weitere Berührung an. Bis dahin fährt das Hero-Standbild langsam, der Knopf zeigt „abspielen“, und Galerie und freie Videos schalten ihre Standbilder nach fünf Sekunden weiter, statt stehen zu bleiben.
- **Galerie:** Die Karte lässt sich mit dem Finger oder der Maus seitlich wischen (senkrechtes Scrollen bleibt beim Browser); die Karte kommt aus der Richtung, in die geblättert wird.
- **Bilderring:** Text „4 Creator, 16 Szenen, ein Studio.“, auf jeder Karte der Name der Figur. Die Karten, die vorn stehen, spielen ihr Video in einer sehr kleinen Fassung (240 × 426, 50 bis 110 KB je Clip), höchstens drei zugleich; geladen wird ein Clip erst, wenn seine Karte zum ersten Mal vorn steht.
- **Prüfansicht für ein echtes Gerät:** Die Adresse mit `?videotest` blendet oben ein, was der Browser für jedes Video meldet (läuft, steht, Fehler, geladen bis) und das Abspiel-Protokoll. Ein Bildschirmfoto davon sagt, warum ein Video nicht läuft.
- **Geprüft (lokal gebaut, Chrome wie ein Telefon):** Ablauf normal und mit einer nachgebildeten Safari-Regel „Start nur während einer Berührung“: Hero läuft (bzw. startet mit dem ersten Wischen), ein ganzer Durchlauf zeigt alle fünf Filme der Reihe nach und dann wieder den ersten, keiner doppelt, kein Stillstand; die Auswahl springt; das erste Galerie-Video läuft, sobald es im Bild ist; Wischen blättert in beide Richtungen und das neue Video läuft; senkrechtes Wischen über die Karte scrollt; im Ring laufen ein bis drei Videos; kein seitlicher Überlauf, keine Fehler. Am Rechner zusätzlich Auswahl, Anhalten, Ziehen mit der Maus. Build, 32 Tests, Lint ohne Fehler; die Typprüfung meldet dieselben 108 älteren Fehler.
- **Zur Frage „WebP oder GIF statt Video“:** nein. Ein GIF derselben Szene ist zehn- bis zwanzigmal so groß, ein animiertes WebP mehrfach so groß, und beide rechnet der Prozessor statt des Videochips. H.264 als MP4 ist auf Telefonen das schnellste Format; das Problem lag im Starten und Wechseln, nicht im Format. Eine höhere Auflösung würde nur langsamer laden.
- **Beim Prüfen der Vorschau gefunden und behoben:** Die Regel „bei sehr langsamer Verbindung bleiben die Standbilder stehen“ (Chrome meldet „2g“) fragte jeder Bereich für sich, zu seinem eigenen Zeitpunkt. Antwortete der Server beim Start langsam, blieb der Hero ein Standbild, während ein Clip weiter unten anlief. Jetzt entscheidet die Seite einmal je Aufruf (`prefersLiteMedia` in `media.tsx`). Safari kennt diese Schätzung nicht, dort greift die Regel nie.
- **Stand der Vorschau:** Commits `1e1f702` und `c438c98` auf origin `design/premium-home`, in Coolify auf die Vorschau gelegt (Bundle `index-Dw7bgOgU.js`). Online geprüft: ein normaler Durchlauf mit vollem Hero-Zyklus und drei Durchläufe mit abgelehntem Autoplay bestanden, dazu Rechner und Handybreite ohne Fehler. Online gemessen (4G-Drosselung, Prozessor viermal langsamer, Median aus drei Läufen): erstes Bild 1,02 s, Inhalt da 2,36 s, Film läuft 3,01 s (vorher 3,6 s), größtes Element 2,44 s; mit 3G und sechsfach langsamerem Prozessor 1,8 s, 5,0 s, 6,3 s (vorher 7,6 s). Live unverändert (`index-BIsdzo2R.js`, `main` `b312415`).
- **Nicht geprüft:** ein echtes iPhone. Die Regel von Safari ist nachgebildet, nicht Safari selbst; ob Videos in den gedrehten Ringkarten auf dem iPhone sauber gezeichnet werden, zeigt erst das Gerät.
- **Nachtrag am selben Tag, nach dem ersten Test des Inhabers am iPhone („soweit läuft es sauber“):**
  - **Mayas Küchen-Szene ersetzt.** Im alten Video hantierte sie mit Gemüse und starrte dabei in die Kamera. Neu im Studio erzeugt (Freigabe des Inhabers bis 1 USD, verbraucht 0,89 $ nach Studio-Schätzung: Startbild Grok Imagine 0,11 $, Video MiniMax H3 6 s 0,78 $): Maya knetet Brotteig und schaut durchgehend auf ihre Hände (`maya-teig.*`, Titel „Brotteig am Morgen“). Bild für Bild gesichtet, dann wie die anderen Clips kodiert (720 × 1280, 820 KB; Ring-Fassung 106 KB). Die vier Dateien der Küchen-Szene sind entfernt. Die runden Bildchen der Creator (Auswahl in der Galerie, Menü) nehmen jetzt ein eigenes Feld `avatar` in `content.ts` statt des Vorschaubilds der ersten Szene; bei Maya ist es das Bild am Fenster.
  - **Mobiles Menü neu (Wunsch des Inhabers: moderner, nicht so kalt).** Statt einer nackten Liste: oben Creator Studio als Bildkarte mit den vier Creator-Gesichtern und dem Hinweis „Vier KI-Figuren aus dem Studio“, darunter Leistungen, Projekte und Kontakt als Zeilen mit einem Satz dazu (der Kontakt zeigt den Gründer), unten nebeneinander „Anfrage senden“ und „Zur App“. Fläche mit blauem und warmem Schein, die Einträge fahren nacheinander ein (ohne bei reduzierter Bewegung). Die Zeilen unter den Einträgen stehen als `hint` in `NAV_LINKS`. Geprüft bei 393 × 660 und 360 × 560: passt ohne Scrollen, Einträge führen zur Seite und schließen das Menü, die aktuelle Seite ist markiert, Escape schließt.
  - **Schriftzug in der Fußzeile neu (Wunsch des Inhabers: nicht mehr blass, in unseren Farben, gern räumlich).** Vorher ein kaum sichtbarer Umriss. Jetzt wie das Logo: Buchstaben von Weiß nach Blau gefüllt, mit Tiefe (derselbe Buchstabe dahinter mit gestaffelten Schatten), oranger Punkt, darunter ein blauer und ein oranger Schein. Die Buchstaben richten sich nacheinander aus der Fläche auf, sobald der Schriftzug im Bild ist, danach läuft alle sieben Sekunden ein oranger Lichtstreif darüber; am Rechner neigt er sich zur Maus. Die Schriftgröße folgt der Breite des Rahmens (Container-Einheit), der Schriftzug füllt die Zeile bei 320, 393 und 1440 px ohne Überlauf. Bei reduzierter Bewegung steht er fertig da. `FootMark` in `Shell.tsx`, Regeln `.pv-foot__mark`, `.pv-foot__word` in `premium-v5.css`.
  - **Bilderring am Rechner breiter (Rückmeldung des Inhabers: zu eng, an den Seiten ist Platz).** Ab 1024 px Breite steht jede Szene zweimal im Ring: doppelter Umfang und Radius bei gleicher Kartengröße, also ein flacher, breiter Bogen statt eines engen Zylinders. Die beiden Fassungen einer Szene stehen sich gegenüber und sind vorn nie zugleich zu sehen; der Text nennt weiter 16 Szenen. Die Drehung dauert dort 140 s statt 70 s, die Karten ziehen gleich schnell. Der große Ring ist weniger geneigt und angehoben (sonst rutschen die vorderen Karten aus der Fläche und werden unten abgeschnitten), die Blickentfernung wächst mit der Bildschirmbreite. Gemessen: Der Ring reicht bei 1024, 1280, 1440 und 1909 px von Rand zu Rand (98 bis 100 %), bei 2560 px über 93 %; vorher waren es bei 1909 px rund 42 %. Weiter höchstens drei Videos zugleich, kein Überlauf. Am Telefon unverändert (16 Karten).
  - **Stand der Vorschau danach:** Commit `f2412d5` (breiter Ring; davor `bb3da98` Schriftzug, `8d44633` Szene und Menü) auf origin `design/premium-home`, in Coolify auf die Vorschau gelegt (Bundle `index-DK-C7OOY.js`). Online geprüft: Menü in beiden Größen, Mayas neue Szene läuft in der Galerie und im Ring, der Ablauf am Telefon besteht normal und mit abgelehntem Autoplay. Live unverändert (`index-BIsdzo2R.js`).
  - **Am 16.11. öffentlich gelesen (für die Planung des Starts in Deutschland und Österreich):** Auf der Live-Seite sind `/impressum`, `/datenschutz` und `/agb` leer (kein Text im Inhaltsbereich); auf der Vorschau zeigen sie den Hinweis „noch nicht veröffentlicht“, eine Seite zum Widerruf gibt es nicht. Die Live-Sitemap nennt vier Adressen (Start und die drei Rechtsseiten). Die `robots.txt` (von Cloudflare verwaltet) sperrt unter anderem GPTBot, ClaudeBot, Google-Extended, CCBot und meta-externalagent. Das Studio meldet öffentlich keine Rechtslinks und eine ausgeschaltete Preisliste (`{"active":false}`).

## 2026-11-15 — Startseite am Telefon: schneller Start, robuste Filme, mehr Raum (nur Vorschau)

- **Anlass (Inhaber):** Am Handy starten die Videos nicht von selbst oder laden zu lange, die Seite „hängt“; dazu der Wunsch nach mehr sichtbarem 3D.
- **Gemessen, bevor etwas geändert wurde (Vorschau, Chrome wie ein Mittelklasse-Handy: 4G-Drosselung, Prozessor viermal langsamer):** Die Videodateien waren nicht das Problem (0,3 bis 1,6 MB, Start am Dateianfang, Teilabrufe gehen). Die Bremse war der Seitenstart: ein Skript mit 342 KB (gzip), danach nacheinander Adresse auflösen, Design, Einstellungen und Logo aus der Datenbank, erst dann der erste Inhalt; bis dahin nur ein Ladekreis. Die ganze Startseite wurde in einem Zug aufgebaut (Prozessor über zwei Sekunden blockiert), und der Film im Hero wechselte am Ende auch auf einen Film, der noch nicht geladen war.
- **Kodierung (nicht gemessen, vorsorglich):** Alle Clips waren H.264 High Level 5.0 mit sechzehn Referenzbildern (x264 „veryslow“). Das liegt über dem, was Hardware-Dekoder vieler Mittelklasse-Handys sicher abspielen. Neu kodiert aus den Originalen mit drei Referenzbildern: Hochformat Level 3.1, Querformat Level 4.0, Dateigrößen praktisch gleich. Dazu fünf kleine Fassungen der freien Videos (960 × 540, `world-*-m.mp4`, rund 60 % kleiner) für Telefone und für das kleine Studio-Fenster.
- **Seitenstart:** (1) `index.html` holt auf den eigenen Adressen (`digital-perfect.com`, `preview.digital-perfect.com`, lokal) sofort das erste Hero-Bild und zeigt es im Ladebild, öffnet die Verbindung zur Datenbank und startet die beiden Abrufe für Einstellungen und Design schon während das Skript lädt (`window.__dpBoot`, übernommen in `useSiteSettings` und `useGlobalTheme` über `src/lib/bootData.ts`). (2) Auf diesen Adressen gilt die Standard-Site als Ausgangswert und wird gegen die Datenbank geprüft (`isHomeHostname`, `SiteContext`). (3) Die klassische Startseite (Abschnitte aus dem CMS, Kontaktvariante) ist eine eigene Datei (`src/pages/ClassicHome.tsx`); Besucher der Premium-Startseite laden sie nicht mehr mit (Hauptskript 267 statt 342 KB gzip). (4) Die Premium-Startseite wartet nicht mehr auf das Logo aus der Verwaltung, baut zuerst nur den Hero und den Rest gleich danach als unterbrechbare Arbeit. (5) Stehen Einstellungen und Design ausnahmsweise noch aus, wird die Seite schon unter dem Ladebild aufgebaut; sichtbar wird sie erst danach, der Wartungsmodus blitzt also nie auf.
- **Filme:** Der nächste Hero-Film wird erst geholt, wenn der laufende ganz geladen ist; ist er am Ende noch nicht bereit, läuft der laufende noch einmal, statt auf ein stehendes Bild zu wechseln. Einblendungen aus der Tiefe laufen am Telefon ohne Unschärfe-Filter.
- **Raum (3D):** Der Kartenstapel der Creator-Galerie steht jetzt wirklich im Raum (die nächsten Szenen liegen hinter der Karte) und neigt sich zur Maus; am Telefon pendelt er von selbst leicht. Neu ist ein Bilderring unter der Galerie: alle 16 Szenen auf einem Zylinder, der sich langsam dreht (reines CSS, läuft nur im Bild, steht bei reduzierter Bewegung). Projektkarten und die Bühne der freien Videos neigen sich zur Maus. Bausteine: `Tilt` in `motion.tsx`, `SceneRing` in `Showcase.tsx`, Regeln am Ende von `premium-v5.css`.
- **Messung nach der Änderung (lokal gebaut, gleiche Drosselung, je drei Läufe, Median; vorher → nachher):** erstes Bild 1,66 s → 0,68 s (und es ist das Hero-Bild statt des Ladekreises); Inhalt da 2,64 s → 1,90 s; Film läuft 4,65 s → 2,82 s; größtes Element (LCP) 3,58 s → 1,95 s. Mit 3G und sechsfach gedrosseltem Prozessor: erstes Bild 3,6 s → 1,4 s, Film läuft 9,1 s → 6,1 s.
- **Geprüft:** Build, 32 Tests, Lint der geänderten Dateien ohne Fehler; die Typprüfung meldet dieselben 108 älteren Fehler wie vorher, keinen neuen. Bilder am Rechner (1440) und in Handybreite (390): Stapel, Ring, Neigung, kein Überlauf.
- **Stand der Vorschau:** Commit `94636ce` auf origin `design/premium-home`, in Coolify auf die Vorschau gelegt (Bundle `index-_YDyRGgh.js`). Online mit derselben Drosselung gemessen (Median aus drei Läufen): erstes Bild 1,08 s, Inhalt da 2,33 s, Film läuft 3,6 s (einzelne Läufe 2,7 bis 3,8 s), LCP 2,40 s; mit 3G und sechsfach gedrosseltem Prozessor 1,8 s / 4,5 s / 7,6 s. Am Rechner und in Handybreite ohne Skriptfehler und ohne Überlauf; Unterseiten und `?design=classic` antworten. Live liefert weiter `index-BIsdzo2R.js`.
- **Beobachtet auf der Vorschau:** Der Webserver (Caddy) schickt keine Cache-Angabe. Derselbe Clip wird deshalb neu übertragen, wenn er an einer zweiten Stelle der Seite gebraucht wird (`maria-cafe.mp4` steht im Hero am Telefon, in der Galerie und im Studio-Fenster), und bei jedem Wiederbesuch wird alles neu geprüft.
- **Nicht geprüft:** ein echtes iPhone oder Android-Gerät. Die Messung ist eine Emulation; ob die neue Kodierung das Hängen auf dem Gerät des Inhabers behebt, zeigt erst das Gerät.
- **Offen, nicht geändert:** Die Vorschau liefert Videos und Bilder ohne Cache-Angabe (Einstellung des Webservers in Coolify); das Favicon aus der Verwaltung ist ein PNG mit 145 KB; die Liste der eigenen Adressen steht zweimal (`index.html` und `src/lib/site.ts`) und muss bei einer neuen Adresse an beiden Stellen ergänzt werden. `main` und die Live-Website sind unberührt.

## 2026-11-13 — Prüfung des Vorschau-Stands vor dem Livegang, fünf kleine Korrekturen (nur Vorschau)

- **Geprüft (Code des Stands `afe6637`):** Links zum Studio, Preisquelle, Formular, Rechtsseiten, Kopfdaten, Navigation, Testdaten, mobile Risiken.
- **Korrigiert:** Die Fehlerseite für unbekannte Adressen ist deutsch, verlinkt intern und meldet `noindex`; der Hinweis auf interne Tabellennamen bei unbekannten Kurzadressen ist entfernt; Titel und Beschreibung in `index.html` nennen die heutige Ausrichtung statt „Wird geladen…“; das Kontaktformular hat ein unsichtbares Feld gegen automatische Einträge und Längengrenzen; die Aussage zu KI-Antworten ist als Möglichkeit formuliert.
- **Geprüft:** Build grün, 32 Tests grün; in den geänderten Dateien keine Typfehler.
- **Offen vor dem Livegang (nicht geändert):** Rechtstexte fehlen (die drei Seiten zeigen den Hinweis „noch nicht veröffentlicht“, eine Widerrufsseite gibt es nicht); der Preisabschnitt braucht den Endpunkt `/api/public/pricing` des Studios, der erst mit dem neuen Studio-Stand und eingeschaltetem Modell antwortet, bis dahin zeigt Live den bisherigen Kostenabschnitt mit Dollar-Limits; echter Formulartest mit E-Mail-Zustellung; Sitemap-Funktion nicht eingespielt und nimmt Forum-Inhalte auf; `/favicon.ico` fehlt in `public/`; `robots.txt` sperrt KI-Crawler; im Repository sind `.env`, `supabase/.temp`, `src.zip` und `work/` versioniert; Forum, Produktseiten und `?design=classic` sind erreichbar, aber nicht verlinkt; echtes iPhone.
- **Entscheidungen des Inhabers:** „Pilotphase auf Anfrage“ oder offene Tarife; Freigabe der Zusagen im Preisabschnitt (ein Credit ist ein Cent, Übertrag, drei Jahre, „inkl. USt“); KI-Crawler; Widerrufsseite; alte Bereiche abschalten; GO für `main`.

## 2026-11-12 — Vorschau nach dem Browser-Prüfbericht nachgezogen (Commit `3045ca1`, nur Vorschau)

- **Anlass:** Go-live-Vorbereitung, Paket 4. Der Prüfbericht selbst lag nicht als Datei vor; die im Auftrag genannten Punkte wurden einzeln nachgeprüft und nur behoben, was sich belegen ließ. Gestaltung, Animationen und Bildwelt sind unverändert.
- **Behoben, P1:** (1) Leere Unterseite nach internem Wechsel: nachgestellt, indem der nachgeladene Seitenbaustein blockiert wurde (passiert nach einem neuen Deploy bei offenem Tab); `lazyPage` in `src/App.tsx` lädt die Seite dann einmal neu (Merker `dp:chunk-reload`). (2) Canonical und `og:url` folgen jetzt dem Seitenwechsel (`src/components/SEO.tsx`). (3) Das Kontaktformular übernimmt das Anliegen der aktuellen Seite und behält kein altes. (4) FAQ und Kostenpunkte nennen kein eigenes Higgsfield-Konto mehr, sondern den Preis vor dem Start. (5) Rechtsseiten: bleiben durch die bestehende Platzhalter-Sperre gesperrt; es wurde kein Rechtstext veröffentlicht.
- **Behoben, P2:** Creator-Tabs als echtes Tab-Muster mit Pfeiltasten, Pos1, Ende; ein Knopf hält alle laufenden Filme und Clips an (`MediaToggle`, gemeinsame Wahl in `media.tsx`); ein ausgeblendeter Clip schaltet nicht mehr weiter (Schutz gegen veraltetes `onEnded`); Jahressumme und Vergleichsbasis bei den Beispielpreisen; Formulierungen zu Instagram („Social-Media-Planung im Kalender“) und Wiedererkennbarkeit entschärft.
- **Behoben, P3:** Titel höchstens 60, Beschreibungen höchstens 155 Zeichen, Kürzung nur an Wortgrenzen; eigenes Teilen-Bild `public/media/studio/share-creator-studio.jpg` (1200 × 630) statt Platzhalter; die Vorschau meldet `noindex,nofollow`; Aussagen zur KI-Sichtbarkeit ohne Zusage einer Nennung; 320, 360 und 390 px ohne Überlauf.
- **Nicht nachstellbar:** falsche Zuordnung von Clip und Titel beim Wechsel (Galerie, Hero-Bühne, freie Videos: 0 Abweichungen in den Prüfläufen). Nur der oben genannte Wettlauf wurde gehärtet.
- **Geprüft:** 32 Website-Tests und Build lokal; online auf der Vorschau (Bundle `index-Kkogr5PA.js`) im echten Chrome: 8 Routen mit richtigen Kopfdaten nach internem Wechsel, Anliegen je Seite, Tastatur, Pause, 9 Seiten bei 320/360/390 px, keine Skriptfehler, keine fehlgeschlagenen Abrufe. Die Live-Website liefert weiter `index-BIsdzo2R.js`; `main` wurde nicht angefasst.
- **Offen, Betreiber:** `public/robots.txt` (von Cloudflare verwalteter Inhalt) sperrt GPTBot, ClaudeBot, Google-Extended, CCBot und andere. Das widerspricht der angebotenen Leistung KI-Sichtbarkeit und ist vor dem Livegang zu entscheiden. Canonical auf dem echten Host lässt sich erst nach dem Livegang endgültig prüfen. Weiter offen wie bisher: Firmendaten, Rechtstexte, Formulartest mit echtem Versand, iPhone, GO.

## 2026-11-12 — Fehlgeschlagener Abruf von `maria-cafe.mp4` auf der Vorschau behoben

- **Meldung:** Auf der Vorschau stand in der Konsole ein fehlgeschlagener Abruf von `maria-cafe.mp4` (`net::ERR_ABORTED`), vor allem am Telefon.
- **Befund (belegt):** Die Datei ist in Ordnung (Status 200, 513 KB, `video/mp4`, spielt ab, kein Fehler am Videoelement). Der Baustein `Clip` (`src/components/premium-home/media.tsx`) setzte ein Video schon ein, sobald es in die Nähe des Bildschirms kam, mit `preload="metadata"`. Chrome begann bei einem pausierten Clip knapp unter dem sichtbaren Bereich zu laden und brach den Abruf gleich wieder ab. Das war kein kaputtes Video, aber ein roter Eintrag in der Konsole und am Telefon verschenktes Datenvolumen.
- **Korrektur:** Ein Clip lädt erst, wenn er wirklich läuft (`preload` ist `none`, bis der Clip gut sichtbar ist, dann `auto`). Standbild, Abspielen im sichtbaren Bereich und Pausieren außerhalb sind unverändert.
- **Geprüft:** lokal und auf der Vorschau im echten Chrome, Startseite und `/creator-studio`, bei 390 und 1440 Pixeln Breite, jeweils mit Durchscrollen der ganzen Seite: kein fehlgeschlagener Abruf mehr, alle eingesetzten Clips geladen und ohne Fehler. Tests 30 grün, Build grün.
- **Auf der Vorschau:** Commit `9cbc044` als Fast-Forward auf origin `design/premium-home`, Vorschau-App darauf gestellt und neu gebaut (Bundle `index-i1NCE6mM.js`). Live unverändert (`index-BIsdzo2R.js`), `main` nicht berührt.
- **Nebenbefund, nicht geändert:** `/media/studio/maria-cafe-tall.mp4` gibt es nicht (die Adresse liefert die HTML-Seite); die Seite verweist nirgends darauf.

---

## 2026-11-12 — Preise von Creator Studio auf der Website (nur Vorschau)

- **Auftrag (Markus):** Die drei Abos, die enthaltenen Credits und die Endpreise für Bilder und Videos verständlich zeigen; keine Einkaufspreise; keine fest eingetragenen Preise, die später von der Superadmin-Verwaltung abweichen.
- **Umsetzung:** Der Kostenabschnitt (Startseite und `/creator-studio`) liest die Preise aus der öffentlichen Preisliste des Studios (`GET /api/public/pricing`, Standardadresse `https://studio.digital-perfect.com/api/public/pricing`, überschreibbar mit `VITE_STUDIO_PRICING_URL`). Neu: `src/components/premium-home/Pricing.tsx` (Abruf, Tarifkarten, Beispielpreise, Nachkaufpakete), Stile `.pv-plan*` und `.pv-pricing*` in `premium-v5.css`. Im Code der Seite steht kein Preis (Test `src/test/studio-pricing.test.ts`).
- **Drei Zustände:** (1) Das Studio gibt eine gültige, eingeschaltete Preisliste aus: Die Seite zeigt sie. (2) Es gibt keine (heute: der Endpunkt ist im Studio gebaut, aber nicht veröffentlicht, und das Geschäftsmodell ist ausgeschaltet): Auf der Live-Domain bleibt der bisherige Kostenabschnitt stehen. (3) Nur auf `preview.*` und lokal: Die Seite zeigt die geplante Preisliste aus `pricing-preview.json` mit dem Hinweis „Vorschau: geplante Preise, noch nicht gültig“ und fragt das Studio nicht, solange `VITE_STUDIO_PRICING_URL` nicht gesetzt ist (sonst gäbe es einen Konsolenfehler, weil der Endpunkt live noch fehlt).
- **`pricing-preview.json`** ist aus dem Modell des Studios erzeugt (Stand 2026-11-12: 49 / 119 / 299 €, 1.000 / 3.000 / 10.000 Credits, Beispiele 17 / 84 / 167 / 606 Credits, Pakete 10 / 25 / 50 €). Sie wird auf der Live-Domain nie verwendet. Ändert sich das Modell vor dem Start, ist sie neu zu erzeugen.
- **Geprüft:** lokal im Browser bei 1440 und 375 Pixeln Breite (drei Tarifkarten, vier Beispielpreise, kein Querscrollen), Tests 15 grün, Build grün.
- **Auf der Vorschau (2026-11-12):** Commit `4e1e160` als Fast-Forward auf origin `design/premium-home`, Vorschau-App darauf gestellt und neu gebaut (Bundle `index-Dniatm7T.js`). Im echten Chrome bei 1440 und 390 Pixeln geprüft: Startseite und `/creator-studio` zeigen drei Tarife (49 / 119 / 299 €) und vier Beispielpreise mit dem Hinweis „geplante Preise“, kein Dollarpreis, kein Querscrollen, keine Konsolenfehler, kein Aufruf an das Studio, einziger fremder Server die eigene Datenbank. Live unverändert (`index-BIsdzo2R.js`).
- **Offen vor dem Livegang:** Reihenfolge beachten: zuerst das Studio mit dem Endpunkt veröffentlichen, dann die Website, sonst meldet der Browser auf der Live-Domain einen fehlgeschlagenen Abruf. Der bisherige Kostenabschnitt nennt Dollar-Limits und das eigene Higgsfield-Konto; er gilt nur, solange das neue Modell aus ist.

---

## 2026-11-12 — Go-live-Vorbereitung: Rechtsseiten abgesichert, Sitemap vorbereitet, Design v5 eingefroren

**Auftrag Markus:** Design v5 ist eingefroren. Verbleibende technische Punkte vor dem Livegang erledigen: Formulartest, Sitemap, Rechtsseiten. Keine Platzhalter veröffentlichen, keine rechtliche Freigabe behaupten. Live bleibt unverändert bis zum ausdrücklichen GO.

- **Befund (nur gelesen):** Die Tabelle `legal_pages` ist anonym lesbar. Für die Digital-Perfect-Site stehen dort drei Zeilen (Impressum, Datenschutz, AGB), alle als veröffentlicht markiert, alle nur mit dem Platzhalter „Bitte pflege diese Seite …“ (Stand 22.03.2026). Der reine Absturz-Fix hätte diese Platzhalter also sofort öffentlich gezeigt.
- **Rechtsseiten:** (1) Absturz-Fix übernommen (`LegalPageTemplate` liest `data` statt `page`; derselbe Patch wie auf `fix/legal-pages-render`). (2) Sperre `isLegalPagePublishable` in `src/hooks/useLegalPages.ts`: Ein Rechtstext wird nur gezeigt, wenn er aus der Datenbank kommt, veröffentlicht ist, mindestens 250 Zeichen hat und keine Platzhalter enthält („Bitte pflege“, `[[`, `]]`, „Platzhalter“, „Lorem ipsum“). Sonst steht dort nur „Der Text dieser Seite ist noch nicht veröffentlicht.“ und die Seite trägt `noindex`. (3) Für die Digital-Perfect-Site laufen die drei Seiten im Premium-Rahmen (`LegalPage` in `PremiumPage.tsx`): Kopf, Fuß mit Rechtslinks und „Cookie-Einstellungen“, Anfrageformular. Andere Sites behalten die alte Ansicht, ebenfalls mit Sperre. Die Texte kommen weiter aus der Verwaltung „Recht & SEO“; im Code steht kein Rechtstext.
- **Sitemap (`supabase/functions/generate-sitemap`, noch nicht eingespielt):** Für die Digital-Perfect-Site kommen die sieben festen Unterseiten dazu (`/creator-studio`, `/leistungen`, `/webdesign`, `/technische-seo`, `/ki-sichtbarkeit`, `/projekte`, `/kontakt`). Rechtsseiten erscheinen nur noch mit echtem Text (gleiche Regel wie oben). Der Test `src/test/sitemap-premium-pages.test.ts` hält die Liste mit dem Code der Website gleich. **Einspielen erst beim Livegang**, sonst listet die Live-Sitemap Seiten, die es dort noch nicht gibt.
- **Edge Functions im Zweig:** Die Commits zum Schlüsselwechsel (Helfer `_shared/supabase-keys.ts`, `config.toml`, Sitemap mit neuem Schlüssel) sind aus dem lokalen Sicherheitszweig übernommen. Damit entspricht `supabase/` im Zweig dem Stand, der seit 07.11./11.11.2026 eingespielt ist. Ohne das hätte ein Einspielen aus diesem Zweig die Sitemap auf den abgeschalteten Altschlüssel zurückgesetzt.
- **Prüfung:** 26 Tests grün (davon neu: Sperre, Premium-Rahmen, Sitemap-Liste), ESLint der geänderten Dateien 0 Fehler, Build ok. Lokal alle elf Seiten am Rechner und mobil: kein Überlauf, kein Platzhalter sichtbar, Rechtsseiten `noindex`.
- **Auf der Vorschau (2026-11-12):** Commit `81f96bb` als Fast-Forward auf origin `design/premium-home`, Vorschau-App darauf gestellt und neu gebaut (Bundle `index-BVOIbgXK.js`). Im echten Chrome am Rechner (1440) und mobil (390): alle elf Seiten ohne Konsolenfehler, ohne fehlgeschlagene Anfragen, ohne Überlauf; die acht Inhaltsseiten `index,follow`, die drei Rechtsseiten `noindex` mit Hinweis statt Platzhalter, überall Fuß und Formular. **Formulartest:** eine eindeutig als Test markierte Anfrage über `/kontakt` abgeschickt, die Datenbank hat sie angenommen (HTTP 201 auf `leads`), die Bestätigung erscheint. Der Eintrag steht in derselben Datenbank wie Live und ist in der Verwaltung unter den Anfragen zu löschen; ob die E-Mail-Benachrichtigung ankam, ist von außen nicht prüfbar. **Beobachtet, nicht geändert:** Vor jeder Cookie-Wahl werden Schriften von `fonts.googleapis.com` und `fonts.gstatic.com` geladen; Cookies und lokaler Speicher sind bis dahin leer. Live unverändert (`index-BIsdzo2R.js`, `main` `b312415`, Sitemap 4 Adressen).
- **Schriften lokal (2026-11-12, Auftrag Markus):** Die beiden Google-Fonts-Aufrufe (`src/index.css` Zeile 1: Inter 300–900, Plus Jakarta Sans 400–800; `src/styles/premium-home.css` Zeile 1: Big Shoulders Display 700–900, JetBrains Mono 400–600) sind durch lokale Regeln ersetzt (`src/styles/fonts-base.css`, `src/styles/fonts-premium.css`, Dateien in `src/assets/fonts/`, 20 Dateien, rund 410 KB, Lizenz OFL 1.1). Es sind genau die Dateien und `@font-face`-Regeln, die Google Fonts bisher ausgeliefert hat (gleiche Schnitte, gleiche Zeichenbereiche, `font-display: swap`); sonst ist nichts geändert. Prüfung am Build: kein Verweis auf `fonts.googleapis.com` oder `fonts.gstatic.com` mehr; Vergleich mit dem Stand davor am Rechner (1440) und mobil (390): Textbreite aller 18 Schnitte und Größe von 17 Elementgruppen auf vier Seiten, 176 Vergleiche, 0 Abweichungen. **Hinweis:** In der lokalen Arbeitskopie liegt eine nicht committete Fassung von `src/index.css` (eigene Änderungen des Inhabers); sie wurde nicht angefasst und enthält in Zeile 1 noch den alten Google-Aufruf. Vor einem Commit dieser Datei Zeile 1 auf `@import "./styles/fonts-base.css";` stellen.
- **Schriften lokal, auf der Vorschau (2026-11-12):** Commit `a8e50d5` als Fast-Forward auf origin `design/premium-home`, Vorschau-App darauf gestellt und neu gebaut (Bundle `index-nP3rUzjn.js`). Im echten Chrome am Rechner und mobil: keine Anfrage mehr an fremde Server außer der eigenen Datenbank, die vier Schriften kommen aus `/assets/`, keine Konsolenfehler. Vergleich mit der Messung vor der Umstellung: 176 Vergleiche, 0 Abweichungen; sechs von zehn Bildschirmfotos sind bytegleich, die übrigen vier enthalten das Hero-Video bzw. das Foto der Kontaktseite. Live unverändert (`index-BIsdzo2R.js`).
- **Offen vor dem Livegang:** (1) Echte Rechtstexte in „Recht & SEO“ einpflegen (Entwürfe liegen außerhalb des Repositories, Angaben und Freigabe stehen aus). Solange das fehlt, zeigen die drei Seiten nur den Hinweis. (2) Sitemap-Funktion einspielen (am Tag des Livegangs). (3) Echtes iPhone/Safari. (4) Merge nach `main` nur mit ausdrücklichem GO; ein Push auf `main` deployt auch die Prerender-App.

---

## 2026-11-11 — Premium-Website v5: Filmbühne, Schritte-Demo, Creator-Galerie, freie Videos, neue Unterseiten (Commits cc28514 und ee24069 auf origin design/premium-home, Vorschau deployt und online geprüft; Live unverändert)

**Auftrag Markus:** Website nahezu veröffentlichungsreif machen. Creator Studio 60–70 % (menschlich erklärt, sieben echte Schritte, Galerie mit mindestens zwei Creatorn), freie KI-Medien, alle Tattoo-Medien ersetzen, obere Seitenhälfte auf das Niveau des Service-Teils heben, kein Onepager, Leistungen 20–30 %. Medienbudget: einmalige Freigabe max. 20 USD. Commit, Push und Vorschau-Deploy für dieses Paket freigegeben; Live bleibt unverändert.

- **Medien (Creator Studio, angemeldete Sitzung von Markus, 2026-11-11):** 13 Startbilder mit Grok Imagine Image 2.0 je 0,11 $ (Maria 6, Laura 4, Maya 3) und 16 Videos mit MiniMax H3: 11 aus Bildern (Maria 6, Laura 4, Maya 1) und 5 freie Videos aus Text (Vulkan, Alpen, Wasserfall, Polarlicht, Filmszene „Roter Planet“). 8 s kosten 1,04 $, 6 s 0,78 $. **Summe laut Studio: 15,99 $** (Tagesanzeige 8,44 → 24,43 $). Keine Wiederholung nötig, kein Auftrag fehlgeschlagen. Kling, Wan und Seedance hatten weiterhin keine Preis-Schätzung von Higgsfield, deshalb MiniMax H3.
- **Geprüft:** Einzelbilder vom Anfang, aus der Mitte und vom Ende jedes Videos: Gesichter stabil, keine Tattoos, keine Wasserzeichen, keine sichtbaren Bildfehler.
- **Aufbereitung:** `public/media/studio/` (64 Dateien, Videos zusammen ca. 25 MB, einzeln 0,5–3,3 MB). Die ersten 0,35 s jedes Videos sind abgeschnitten, weil die Clips dort kurz stillstehen; das Standbild jedes Videos ist sein erstes Bild. `public/media/maria/` (alle Tattoo-Medien und die Standbilder vom 07.11.) ist gelöscht.
- **Startseite:** Hero mit Filmbühne (`media.tsx`, `FilmStage`): fünf Filme blenden ineinander über und laufen endlos, am Rechner Querformat, am Telefon Hochformat; beim Scrollen zieht sich die Filmfläche zurück. Danach: KI-Modelle → „Vom ersten Bild bis zum fertigen Post“ (`StudioSteps.tsx`, sieben Schritte mit nachgebautem Studio-Fenster) → Creator-Galerie (`Showcase.tsx`, Maria, Laura, Maya, Szenen zum Durchklicken) → freie Videos ohne Creator → Kosten → Leistungen → Projekte → Gründer → Formular. Helle Flächen liegen als abgerundete Platten im dunklen Raum, Karten und Fenster fahren aus der Tiefe nach vorn (`Depth` in `motion.tsx`). Neues Stylesheet `src/styles/premium-v5.css`.
- **Unterseiten:** neu `/leistungen` (Überblick über sechs Leistungen), `/projekte` (vier Projekte groß), `/kontakt`; `/creator-studio` zeigt jetzt Schritte, Galerie, freie Videos, Funktionen, Kosten und FAQ. `/webdesign`, `/technische-seo`, `/ki-sichtbarkeit` bleiben. Navigation: Creator Studio, Leistungen, Projekte, Kontakt.
- **Texte:** ohne Marketingfloskeln; der Ablauf folgt den sieben Schritten des Studios. Schritt 5 heißt „Freie Videos ohne Creator“: **freie Bilder ohne Creator kann das Studio heute nicht** (die Bilder-Seite verlangt einen Creator), deshalb steht das nicht auf der Seite. Tattoos stehen als bewusste Grenze in der FAQ.
- **SEO:** Startseite hat eigenen Titel und eigene Beschreibung (nur Premium-Startseite), jede Unterseite Titel, Beschreibung und strukturierte Daten.
- **Geprüft:** `tsc` ohne Fehler in den geänderten Dateien, ESLint 0 Fehler, `vite build` grün; lokal Desktop 1440 und Telefon 375: keine Konsolenfehler, kein seitliches Überlaufen, keine fehlenden Bilder.
- **Online geprüft (echtes Chrome, 1440 und 390, preview.digital-perfect.com):** erstes Hero-Video läuft nach 2,7 s (Rechner) bzw. 1,8 s (Telefon); 48 s Beobachtung ohne einen Messpunkt ohne laufendes Video, Reihenfolge der Filme stimmt; Galerie (3 Creator), freie Videos (5), Schritte, Navigation, acht Seiten: keine Konsolenfehler, keine fehlgeschlagenen Anfragen, kein seitliches Überlaufen, keine fehlenden Bilder, keine Anfrage mehr an `/media/maria`. Das Formular wurde nicht abgeschickt. Screenshots `online-v5-*` in `TURBO-DIGITAL-LAUNCH_Startseite-Vorschau/`.
- **Nachtrag am selben Abend (Auftrag Markus): vierter Creator und kleinere Videos.** Im Studio neu angelegt: **Leon Marlow** (`cr_2bd3f002fd52`, männlich, 29, Profil, Masterbild 0,08 $, Referenzpaket mit Frontal, 3/4, Seite, Ganzkörper 0,42 $, jede Ansicht gesichtet und bestätigt) und drei Testbilder (Café, Küste, Fitnessstudio, je 0,11 $). Zusammen 0,83 $; Medien für dieses Paket damit 16,82 $ von 20 $. Die Galerie zeigt jetzt vier Creator (Leon mit drei Bildern). Alle 18 Videos neu kodiert: quer 1600 × 900 statt 1920 × 1080, CRF 29 statt 26, `veryslow`, `aq-mode=3`; zusammen 14,2 MB statt 25,6 MB, größtes Video 1,6 MB statt 3,3 MB. Im Bildvergleich (Wasserfall, Polarlicht) kein sichtbarer Unterschied.
- **Feinschliff 2026-11-12 (Auftrag Markus: „fertigstellen statt ausbauen“).** Alle acht Seiten am Rechner (1440) und mobil (390) in Abschnitten gesichtet, danach behoben: (1) Galerie-Überschrift jetzt „Vier Creator. Jeder unverwechselbar.“ (2) Am Telefon lief der Text neben der Galerie über den Bildschirmrand (die Szenenleiste hatte die Spalte aufgezogen). (3) Eigene Fußzeile `PremiumFooter` in `Shell.tsx` statt der alten gemeinsamen (andere Schrift, andere Breite, Text „Vertriebsmaschinen“, toter Link „Ablauf“, „Back to Top“); Rechtliches und E-Mail kommen weiter aus den Website-Einstellungen. (4) Der schwebende Knopf „Cookie-Einstellungen“ lag über dem Inhalt und war auf dunklem Grund unlesbar: auf Premium-Seiten ausgeblendet (Klasse `cookie-reopen` in `CookieBanner.tsx`), der Link steht in der Fußzeile. (5) Doppelter Punkt in drei Überschriften (Webdesign, Technische SEO, KI-Sichtbarkeit). (6) Fachlich falsch: „Hauptbild und fünf Ansichten“ → „Hauptbild und vier weitere Ansichten“ (Studio: master + front, three_quarter, side, full_body). (7) Schritte-Demo schaltet nur noch weiter, solange sie im Bild ist, und hat am Telefon eine feste Höhe (vorher 530–676 px je Schritt, jetzt 652 px): die Seite springt nicht mehr. (8) Mobiler Hero: dunkler Verlauf beginnt früher, die orange Zeile ist lesbar. (9) Unterseiten mobil: Titel etwas kleiner, der orange Punkt rutscht nicht mehr allein in die nächste Zeile. (10) Zeile über dem Titel wiederholt nicht mehr die Brotkrume („Leistungen · Web, SEO, KI-Sichtbarkeit“ usw.). (11) Kontakt: Titel „Schreib uns. Wir antworten noch selbst“, Kopf und Formular rücken zusammen, doppelter Satz entfernt. (12) Studio-Seite: Reihenfolge wechselt jetzt hell/dunkel (Kosten vor Funktionen, Funktionen auf dunkler Fläche) statt drei heller Platten nacheinander. (13) Texte geglättet (Hero, Schritte-Einleitung, Szenen-Schritt). Keine neuen Medien, keine Kosten.
- **Feinschliff online (2026-11-12):** Commit `33a1ed4` als Fast-Forward auf origin `design/premium-home`, Vorschau-App in Coolify auf diesen Commit gestellt und neu gebaut (Bundle `index-FEcUbjru.js`). Im echten Chrome geprüft (1440 und 390): acht Seiten ohne Konsolenfehler, Überlauf, fehlende Bilder oder unsichtbare Texte; Hero-Video startet nach 1,7 s / 2,3 s, 25 s ohne Messpunkt ohne laufendes Video; Hero-Knopf, Navigation, Kacheln, Fußlinks und Formular-Vorauswahl funktionieren (Formular nicht abgeschickt). Live unverändert (`index-BIsdzo2R.js`, main b312415). Für den Livegang fehlen weiter: Rechtsseiten (Fußlink Datenschutz führt auf eine leere Seite im alten Rahmen), ein echter Formulartest, iPhone/Safari, Sitemap.
- **Offen:** (1) Sitemap kennt die Premium-Unterseiten nicht (Edge Function liest nur die Datenbank). (2) Texte liegen im Code (`content.ts`, `pages.ts`), nicht im Admin-CMS. (3) Echtes iPhone/Safari nicht getestet. (4) Rechtsseiten sind weiter leer (eigenes Arbeitspaket). (5) Alte, nicht mehr benutzte Regeln in `premium-home.css` (Reel, Hero-Film, Kontaktbogen, Monitor) sind noch nicht ausgeräumt.

---

## 2026-11-11 — Neue Maria-Medien für die Premium-Seiten (Kostenfreigabe Markus, max. 12 USD; Commit 267c2a0 auf origin design/premium-home, Vorschau deployt und online geprüft, Bundle index-DrPpGYhr.js; Live unverändert)

- **Erzeugt im Creator Studio (Creator Maria Noelle, angemeldete Sitzung von Markus):** 7 Startbilder mit Grok Image 2.0 je 0,09 $ (Café, Studio, Fluss, Wald, Gipfel im Format 9:16; „Abend am Meer“ und „Nacht im Loft“ in 16:9), Referenzen je Bild: Master, 3/4 und die Tattoo-Referenz („Sonstige“). Daraus 7 Videos mit **MiniMax H3 (Bild zu Video, 2K)**: 2 × 8 s je 1,04 $ (Hero), 5 × 6 s je 0,78 $. Prompt-Assistent: 6 Aufrufe (zwei davon vom Assistenten selbst verworfen, ohne Bild). **Summe laut Studio („Heute geschätzt“): 6,65 $.** Der von Higgsfield wirklich abgerechnete Betrag steht nur im Higgsfield-Konto.
- **Warum MiniMax H3 statt Kling 3.0 Pro:** Higgsfield lieferte am 11.11. für Kling, Wan und Seedance (Bild zu Video) keine Preis-Schätzung („estimate response had no credits/usd amount“). Ohne Schätzung startet das Studio keinen Auftrag; die Kostenkontrolle wurde nicht umgangen. MiniMax H3 hatte eine Schätzung, ein Testclip wurde zuerst geprüft.
- **Geprüft (Einzelbilder aus jedem Clip):** Gesicht stabil, Tattoo am linken Unterarm in allen Szenen, keine Bildfehler, kein Wasserzeichen, keine zweite Person.
- **Eingebaut:** `public/media/maria/` neu: `hero-meer`, `hero-loft` (1920 × 1080, mit Poster), `reel-`/`poster-` für `studio`, `cafe`, `gipfel`, `fluss`, `wald` (720 × 1280, ohne Ton). Entfernt: `reel-luft`, `poster-luft*`, `still-luft-gesicht`, `still-studio-lauf`, `still-fluss`. Alle Videos zusammen 7,7 MB. `content.ts`: `HERO_FILMS` = Meer, Loft, Dach (wechseln automatisch mit Überblendung), `REEL_SCENES` = fünf neue Szenen, Kontaktbogen zeigt fünf Videos.
- **Lokal geprüft (Chrome, 1440 und 390):** drei Hero-Filme wechseln, fünf Szenen wechseln am Telefon, Kontaktbogen spielt, kein Überlaufen; Build grün.
- **Offen:** Commit, Push und Vorschau-Deploy nach GO. Originale (2K) liegen im Studio in der Bibliothek.

---

## 2026-11-11 — Premium-Website v4: Farbsystem, endloser Hero, 7-Schritte-Ablauf, vier Unterseiten (Branch design/premium-home, nur Vorschau)

**Auftrag Markus:** v3 konsequent weiterentwickeln: Blau-Schwarz mit eleganten Weißflächen, Orange nur als Akzent, grelle Preisfläche neu, Hero-Videos dürfen nie stehen bleiben (Mobile-Autoplay), Creator Studio einfach erklären (70 %), Web/SEO/KI-Sichtbarkeit klar positionieren (30 %), High-Risk nur dezent, Unterseiten erlaubt. Kein Push/Deploy ohne Freigabe.

- **Farben:** Grundton Blau-Schwarz (`#070b15`), helle Flächen `.pm-light` (kühles Weiß, weiße Karten), Orange nur noch für Buttons, Kicker und kleine Akzente; Glühflächen und Schatten sind blau. Dritte Hero-Zeile als Kontur statt orange Fläche.
- **Hero (`Reel.tsx`):** Videos laufen endlos. Rechner: `HERO_FILMS` wechselt automatisch mit Überblendung (derzeit ein 16:9-Film, der weich von vorn beginnt; weitere Filme nur in `content.ts` ergänzen). Telefon: vier Hochformat-Clips im Wechsel. Autoplay: `muted`/`playsinline` zusätzlich als Attribute, `autoPlay` am ersten Clip; blockiert der Browser, fährt das Standbild langsam (Ken Burns) und die erste Berührung startet; Rückkehr in den Tab und hängende Clips (6 s) werden abgefangen.
- **Startseite:** Hero → Modellband → „Von der Idee zum fertigen Post. In sieben Schritten.“ (hell, anklickbar, läuft von selbst) → Kontaktbogen/Oberfläche → Kosten (hell, ersetzt orange Fläche und die Kontrolle-Liste) → Agenturteil mit Terminal und drei Säulen (Webdesign, technische SEO, KI-Sichtbarkeit) → Projekte (hell) → Gründer → Formular. Branchen-Dossiers entfernt; nur noch ein dezenter Satz zu anspruchsvollen Branchen (Startseite und /webdesign).
- **Unterseiten** (nur Digital-Perfect-Site, über Route `/:slug` in `PremiumOrDynamicPage.tsx`, alle anderen Slugs/Sites weiter `DynamicPage`): `/creator-studio`, `/webdesign`, `/technische-seo`, `/ki-sichtbarkeit`. Inhalte in `premium-home/pages.ts`, Vorlage `PremiumPage.tsx` (Hero mit eigenem Visual, Kacheln, Ablauf, FAQ mit FAQPage-Schema, Service-/SoftwareApplication-Schema, Formular mit Themen-Vorauswahl). Keine Preise, Fristen oder Garantien.
- **Navigation:** Kopf, Befehlspalette und Telefon-Tab-Leiste führen jetzt auf die Seiten (`Shell.tsx`, `AppShell.tsx`). Formular-Thema neu: „KI-Sichtbarkeit (GEO)“.
- **Fakten Creator Studio** (aus dessen PROJEKTSTATUS): Planung für Instagram, TikTok, X, Reddit; Veröffentlichen nur Instagram, in Erprobung, nie ohne Freigabe. So steht es auf der Seite („posten oder herunterladen“).
- **Geprüft:** `tsc` ohne Fehler in den neuen Dateien (die Fehler in `App.tsx` Zeile 147–150 bestanden schon vorher), ESLint 0 Fehler, `vite build` grün; Browser lokal Desktop 1440 (Start + vier Unterseiten) und Telefon 390 (kein seitliches Überlaufen, Clip läuft stumm/inline). Screenshots `v4-*` in `TURBO-DIGITAL-LAUNCH_Startseite-Vorschau/`.
- **Offen:** (1) Die neuen Seiten stehen nicht in der Sitemap (Edge Function `generate-sitemap` liest nur die Datenbank) und nicht im Admin-CMS (Texte in `pages.ts`). (2) Meta-Titel der Startseite kommt weiter aus der Datenbank („SEO & Webdesign Agentur Linz“). (3) Medien-Ersatz (fünf Szenen, zwei weitere 16:9-Hero-Filme) braucht Kostenfreigabe. (4) Echtes iPhone/Safari nicht getestet. (5) Commit, Push, Vorschau-Deploy nur nach GO.

---

## 2026-11-11 — Premium-Startseite v3: App-Gefühl und „Deep-Web“-Service-Teil (Branch design/premium-home, nur Vorschau)

**Auftrag Markus:** Premium-Startseite konsequent verbessern (70 % Creator Studio, 30 % Webdesign/SEO mit High-Risk-Wirkung), Webapp-Gefühl, Mobile First; direkt umsetzen, kein Push/Deploy.

- **App-Schale** (`premium-home/AppShell.tsx`): aktive Sektion in der Navigation (Scrollspy), Befehlspalette mit Strg/⌘ + K und Suchfeld im Kopf (ab 1180 px), auf dem Telefon eine Tab-Leiste unten (ab Ende des Hero, verschwindet am Formular; Support-Knopf wird darüber gehoben).
- **Service-Teil als dunkle Ops-Konsole** (`premium-home/OpsSection.tsx`): ersetzt die helle Papierfläche. Überschrift „entschlüsselt“ sich beim Sichtbarwerden, Terminal tippt einen Beispielablauf eines Audits (ausdrücklich als Beispiel, keine Garantien), sechs Leistungen als Module mit Code (`SVC/01 · SEO.CRAWL`). Inhalte und Link „Webagentur Linz“ unverändert.
- **Branchen als Dossiers:** Aktennummer, „Restricted“-Stempel, geschwärzte Schwerpunkte, die sich beim Sichtbarwerden freilegen. Hinweis „keine Garantien, keine Rechtsberatung, kein Zahlungsdienstleister“ bleibt.
- **Formular:** Thema als Auswahlchips statt Dropdown. Buttons und Befehlspalette wählen das Thema vor („Pilot anfragen“, „Projekt anfragen“). Gleiche Felder in `leads` wie vorher.
- Gemeinsame Bausteine in `premium-home/motion.tsx` (Reveal, Decrypt, useInViewOnce). Reduzierte Bewegung wird respektiert, Screenreader lesen die fertigen Überschriften.
- **Geprüft:** `tsc` ohne Fehler in premium-home, ESLint 0 Fehler (nur Fast-Refresh-Hinweise), `vite build` grün, Browser lokal Desktop 1440 und Telefon 390 (kein seitliches Überlaufen, Palette und Vorauswahl funktionieren). Screenshots `v3-*` in `TURBO-DIGITAL-LAUNCH_Startseite-Vorschau/`.
- **Lokal:** `.env.local` (ignoriert) mit dem öffentlichen Publishable Key, weil die `.env` noch den seit 11.11. deaktivierten Legacy-Schlüssel enthält und die Seite lokal sonst bei 99 % hängen bleibt.
- **Stand:** Commit und Vorschau-Deploy nach GO von Markus (11.11.), Live unverändert; Markus' eigene uncommittete Änderungen (Header.tsx, ContactHomepage.tsx, index.css, contact-homepage.css, src.zip) nicht mit einchecken.

---

## 2026-11-07 — Higgsfield-Medien (Kostenfreigabe A+B, max. 5,00 USD) und Desktop-Hero-Film (Branch design/premium-home, nur Vorschau)

**Auslöser:** Ausdrückliche Kostenfreigabe von Markus: Paket A (16:9-Startbild plus ca. 8-s-Video, Maria Noelle) und Paket B (vier neue Maria-Bilder), Gesamtlimit 5,00 USD inkl. Wiederholungen, Einzelbild höchstens 0,10 USD, Kostenvorschau vor jedem Auftrag, keine Änderung der Studio-Budgeteinstellungen. Paket C ausdrücklich nicht freigegeben.

### Erzeugt (im Creator Studio, Creator Maria Noelle, angemeldete Sitzung von Markus)
- Fünf Bilder mit Grok Image 2.0, je Kostenvorschau und Studio-Schätzung 0,09 $: Donau-Promenade (9:16), Café am Fenster (3:4), Neonnacht (9:16), Frühnebel am See (2:3), Hero-Startbild Dach (16:9). Referenzen je Bild: Master, 3/4, Ganzkörper (bei fünf Referenzen lag die Schätzung bei 0,11 $, also über dem Bildlimit; die Auswahl wurde nur für diese Bilder reduziert, keine Studio-Einstellung geändert).
- Ein Video mit Kling 3.0 Pro (Bild zu Video aus dem Hero-Startbild), 8 s, 1920 × 1080, ohne Ton: Kostenvorschau und Studio-Schätzung 0,90 $.
- Summe laut Studio: 1,35 $ (Kopfzeile „Heute geschätzt“ und Bibliothek). Das Studio kennt den von Higgsfield tatsächlich abgerechneten Betrag nicht (Feld „Abgerechnet laut Higgsfield“ war leer und blieb leer); die Abrechnung lässt sich nur im Higgsfield-Konto prüfen.
- Keine Wiederholungen nötig, keine weiteren Aufträge. Es wurden keine Studio-Einstellungen geändert.

### Nutzungsbedingungen Higgsfield (gelesen 2026-11-07)
- Terms of Use („Last updated: October 23, 2026“, Abschnitt 4.4): Higgsfield beansprucht kein Eigentum an Outputs und schränkt die kommerzielle Nutzung nicht ein, ohne Bindung an einen Tarif. Pflichten: Outputs nicht für KI-Training verwenden (5.2 iv), nicht als menschlich erzeugt ausgeben (5.2 xi, 11.7), KI-Kennzeichnung, wo gesetzlich verlangt (5.5). Die Seite trägt die Kennzeichnung „KI-generiert in Creator Studio. Maria Noelle ist eine fiktive Figur.“
- Offen/unklar: Drittmodell-Richtlinien (Abschnitt 8: bei Konflikt gilt die strengere, Anbieter werden nicht genannt), Wasserzeichen-Regel nur im Help Center, Abgrenzung App-Betrieb und „service bureau“ (1.2 vs. 11.5), Freistellung nur im Enterprise-Tarif laut Help Center. Gilt für die schon eingebundenen Maria-Clips gleichermaßen.

### Umgesetzt
- **Desktop-Hero (ab 1024 px):** `HeroFilm` in `Reel.tsx`: 16:9-Film füllt den Hero, linke Bildhälfte dunkel für den Text, Abdunklung von links, oben (Navigation) und unten (Übergang zum Modellband). Der Film läuft einmal (8 s) und bleibt auf dem letzten Bild stehen. Bedienleiste unten rechts mit Szenenname, Modell, KI-Kennzeichnung, Zeitmarke und Abspielen/Pause/Wiederholen. Bei reduzierter Bewegung, Datenspar-Modus oder blockiertem Autoplay bleibt das erste Bild und der Film wird erst auf Knopfdruck geladen. Unter 1024 px unverändert: Vollbild-Showreel aus den vier Hochformat-Szenen.
- **Neue Motive statt Wiederholung:** Kontaktbogen (Kachel „Café“ statt doppeltem „Nahaufnahme“-Standbild), Studio-Monitor (Szenen: Dach, Donau, Neon, See), Ablauf-Filmstreifen (Donau, Neon, Hochformat-Ausschnitt aus dem Hero-Film, See; Schritt 1 bleibt die Nahaufnahme).
- Medien in `public/media/maria/`: `hero-dach.mp4` (2,3 MB, H.264, ohne Ton), `hero-dach-poster.webp`, `still-{cafe,donau,neon,see,dach}.webp` plus `-thumb`. Originale (Download-Ordner) nicht im Repo.

### Prüfung
- Lokal im Browser (Desktop 1440 und 1024, Mobile 390): kein horizontales Überlaufen, keine Konsolenfehler, Film läuft einmal und bleibt stehen, Abbruch-Requests beim Szenenwechsel sind harmlos. `eslint` ohne Fehler, `vite build` erfolgreich.
- Nicht geprüft: echte Geräte (iPhone/Safari), Lighthouse/Core Web Vitals.

---

## 2026-11-07 — Premium-Redesign Phase 2: Visual Experience (Branch design/premium-home, nur Vorschau)

**Auslöser:** Auftrag „Phase 2: Visual Experience“. Konzept, Marke und Positionierung bleiben; die Seite wird visuell kräftiger und zeigt echte Creator-Studio-Ergebnisse statt Symbolbildern. Produktion, Creator Studio, Datenbank und Admin unverändert.

### Erledigt
- **Echte Maria-Videos:** Markus hat die Verwendung bestehender Maria-Noelle-Videos aus dem Creator-Studio-Verlauf ausdrücklich freigegeben. Zugriff über die angemeldete Sitzung von Markus im Browser (nur Lesen, keine Schlüssel, kein Token, keine Änderung im Studio). Gesichtet wurden 14 der Maria-Videos (Filter Creator „Maria Noelle“, Art Video); vier eingebunden (Wan 3.0: Sprung über den Alpen, Nahaufnahme im Studio; Kling v3.0 Pro: Trittsteine im Fluss; Kling v3.0 Standard: Waldweg). Modellangaben stammen aus den Auftragsdaten. Bewusst nicht verwendet: Badezimmer-Tanzclips, Clips mit überwiegend Rückansichten, der Produkt-Clip („Ultra PH-“), Produktionen mit „Laura“ im Titel sowie alle Medien anderer Creator (Laura Bellame, Maya MaBelle, Markus Schulz).
- Web-Aufbereitung mit ffmpeg: 720 × 1280, H.264, ohne Ton, ohne Metadaten außer Technik, 1 bis 2 MB je Clip (zusammen rund 6 MB), dazu WebP-Poster und Standbilder (rund 0,5 MB) in `public/media/maria/`. Die Originale (bis 59 MB) liegen nicht im Repo.
- **Hero:** `Reel.tsx` (`ReelPlayer`): Showreel aus vier Szenen. Telefon: Vollbild-Video mit Story-Balken, Szenenname und Modell, Text und Knöpfe darüber. Rechner: hohes Filmbild mit Eckmarken, Zeitmarke aus der Abspielzeit, Szenenwahl darunter, leichter Scroll-Versatz. Es läuft immer nur ein Video, das nächste lädt erst nach 45 % des aktuellen. Pause/Abspielen immer bedienbar; bei reduzierter Bewegung, Datenspar-Modus, langsamer Verbindung oder blockiertem Autoplay bleibt das Standbild.
- **Kennzeichnung:** „KI-generiert in Creator Studio. Maria Noelle ist eine fiktive Figur.“ steht im Hero und unter dem Kontaktbogen.
- **Studio-Abschnitt:** Kontaktbogen mit echten Szenen (Telefon: wischbar mit einrastenden Kacheln, Rechner: fünf Spalten mit Versatz). Videos laden erst in Bildschirmnähe und spielen nur, solange sichtbar (`LazyClip`). Der Studio-Monitor sitzt jetzt hier statt im Hero und zeigt Marias echte Szenen; Steckbriefe, Kosten und Termine bleiben als Beispieldaten gekennzeichnet.
- **Ablauf:** Filmstreifen mit echten Szenenbildern statt reinem Text.
- **Kontrast:** Orangefarbenes Farbband mit den Voreinstellungen der Kostenkontrolle (0,10 $ Bild, 2,00 $ Video, 10 $ Tag; Werte aus `CONTROL_SPECS`), helle Papierfläche für die Leistungen mit Icon-Karten statt Textzeilen, Projektkarten mit Browserrahmen und wischbarer Reihe am Telefon.
- `FrameStill.tsx` (Symbolbilder) entfällt, weil nichts mehr darauf verweist.

### Higgsfield
- Keine neue Generierung. Der einzige Zugang wäre das Creator Studio (angemeldet) oder der API-Schlüssel des Servers; Letzteren nutze ich nicht. Ein zusätzlicher querformatiger Hero-Clip und einige Standbilder bräuchten eine Kostenfreigabe von Markus (Schätzung im Bericht).

### Prüfung
- Lokal im Browser (Desktop 1440, Mobile 390): kein horizontales Überlaufen, keine neuen Konsolenfehler, Szenenwechsel und Vorladen funktionieren. `tsc` zeigt nur die bekannten Fehler im Bestand, keine in den neuen Dateien. `vite build` erfolgreich.
- Nicht geprüft: echte Geräte (iPhone/Safari-Autoplay), Lighthouse/Core Web Vitals.

### Offen
- Bildrechte/Nutzungsbedingungen von Higgsfield für Marketing-Nutzung der Ausgaben nicht geprüft.
- Das Repository ist öffentlich: die Clips sind damit im Branch `design/premium-home` öffentlich abrufbar (so wie sie später auf der Seite öffentlich wären).
- Texte weiter hartcodiert in `content.ts` (CMS-Anbindung, SEO-Metadaten außerhalb dieses Auftrags).

---

## 2026-11-07 — Premium-Redesign Phase 1: neue Startseite (nur lokal, nichts veröffentlicht)

**Auslöser:** Auftrag „Premium Redesign Phase 1“ (Sicherheitsmigration bewusst pausiert). Die Startseite soll Digital-Perfect als Software- und KI-Marke zeigen: Creator Studio vorn (ca. 60–70 %), Dienstleistungen und High-Risk-Fokus dahinter (ca. 30–40 %).

### Erledigt
- Neue Komponentengruppe `src/components/premium-home/` (`PremiumHome.tsx`, `StudioMonitor.tsx`, `FrameStill.tsx`, `content.ts`) und `src/styles/premium-home.css`. Alle Stile hängen an `.pm`; die Farben folgen dem Creator-Studio-Designsystem (Anthrazit `#0b0c0f`, Orange `#ff6b2c`).
- `src/pages/Index.tsx`: zeigt die Premium-Startseite nur für die Digital-Perfect-Site (`DEFAULT_SITE_ID`), analog zur Kontaktvariante vom 11.09. Mit `/?design=classic` bleibt die bisherige Startseite (Kontaktvariante bzw. CMS-Abschnitte) erreichbar. Mandanten sind nicht betroffen. FAQ-Schema wird in der Premium-Variante nicht ausgegeben, weil sie keine sichtbare FAQ hat.
- Lead-Formular der Premium-Startseite schreibt dieselben Felder in dieselbe Tabelle `leads` wie `ContactSection`.
- Branch `design/premium-home` baut auf `main` (b312415) auf und enthält bewusst nichts aus `phase1/security-legal` (Schlüsselumstellung der Edge Functions, `config.toml`, Secret-Skripte, Rechtsseiten-Fix). Diese Änderungen bleiben getrennt auf `phase1/security-legal` und sind unveröffentlicht. Die Premium-Startseite braucht davon nichts.

### Bewusste Entscheidungen
- Keine echten Creator-Studio-Screenshots oder Ergebnisbilder verfügbar (Repo enthält nur Icons). Darum: vereinfachte Oberflächen-Darstellung mit Beispieldaten und grafische Symbolbilder (gleiche gesichtslose Silhouette mit orangefarbenem Ohrring in wechselnden Szenen). Beides ist auf der Seite als Darstellung bzw. Beispiel gekennzeichnet. Keine bezahlte Generierung.
- Nur belegte Aussagen: Modelle und Funktionsumfang aus README/PROJEKTSTATUS von Creator Studio. Nicht behauptet: Kundenzahlen, Lip-Sync, automatisches Veröffentlichen, Ranking- oder Rechtsgarantien. Status „Pilotphase, Zugang auf Anfrage“ steht sichtbar auf der Seite.
- Zahlungsanbieter-Beratung ausdrücklich ohne Zahlungsabwicklung formuliert; Branchenblock mit „Erfahrung, keine Garantien. Keine Rechtsberatung.“
- Neue Schriften nur für diese Seite: Big Shoulders Display (Überschriften) und JetBrains Mono (Beschriftungen) über Google Fonts, wie schon Inter und Plus Jakarta Sans.

### Prüfung
- Browser (Desktop 1440 px, Mobile 390 px): kein horizontales Überlaufen, mobiles Menü, Studio-Monitor-Tabs, sticky Leistungsspalte geprüft. Keine neuen Konsolenfehler durch die Seite.
- `tsc`: 108 Fehler gesamt wie im Bestand, keine in den neuen Dateien. ESLint auf den neuen Dateien und `Index.tsx` sauber. Ein `vite build` erfolgreich.
- Nicht geprüft: echte Geräte, Lighthouse/Core Web Vitals, Prerender-Weg über den Cloudflare-Worker, Absenden des Formulars (würde einen Lead in die Produktivdatenbank schreiben).

### Offen vor Veröffentlichung
- Texte der Premium-Startseite stehen in `premium-home/content.ts`, nicht im Admin-CMS. Die Regel „Texte über Admin bearbeitbar“ ist damit noch nicht erfüllt (Entscheidung nötig: eigener Content-Schlüssel analog `home_contact_page`).
- Navigation und Footer-Inhalt kommen teils aus dem CMS: Footer-Text nennt noch „Premium Webdesign, SEO und digitale Vertriebsmaschinen“. Meta-Title/-Description der Startseite („SEO & Webdesign Agentur Linz“) passen nicht zur neuen Positionierung, wurden aber nicht geändert (SEO-Entscheidung).
- Echte Screenshots und Beispielergebnisse aus Creator Studio sowie ein Hero-Video (Higgsfield, bezahlt, nur nach Freigabe und Kostenangabe) würden die Darstellung ersetzen.
- Google Fonts werden von Google geladen (wie bisher); für die Datenschutzprüfung ggf. selbst hosten.

### Online-Vorschau: Befund zur vorhandenen Infrastruktur (2026-11-07, nur gelesen, nichts geändert)
- Es gibt keine Staging- oder Vorschau-Umgebung. Coolify führt für das Projekt „Digital-Perfect-Hub“ nur die Umgebung `production` mit der Anwendung „Digital-Perfect-Hub Main (Frontend)“. Sie baut den Branch `main` des Repos und bedient `digital-perfect.com`, `www`, `media-bro.com`, `www.media-bro.com` und `dev.digital-perfect.com`. `dev.digital-perfect.com` ist also nur ein weiterer Domainname der Produktion (gleiches Bundle), keine Testumgebung.
- Der einzige GitHub-Webhook (an Coolify) hört nur auf `push`. Ein Push auf einen anderen Branch löst deshalb kein Deployment der Produktion aus.
- Coolify-„Preview Deployments“ nutzen die Vorlage `{{pr_id}}.dev.digital-perfect.com`. Dafür fehlt der DNS-Eintrag (`*.dev.digital-perfect.com` ist nicht vorhanden, NXDOMAIN), außerdem fehlen `pull_request`-Ereignisse im Webhook. Beides wären Änderungen an der Produktionsinfrastruktur und wurden nicht vorgenommen.
- Weitere Wege (GitHub Pages, Tunnel, zusätzliche Coolify-Anwendung) wären neue Infrastruktur und wurden nicht aufgebaut.
- Der Branch `design/premium-home` liegt auf GitHub. Markus hat danach eine eigene Coolify-Anwendung freigegeben (siehe unten).

### Online-Vorschau eingerichtet und geprüft (2026-11-07)
- **Adresse:** https://preview.digital-perfect.com, passwortgeschützt (HTTP Basic Auth, Benutzer `preview`). Das Passwort steht nur in der lokalen Datei `TURBO-DIGITAL-LAUNCH_Startseite-Vorschau/Vorschau-Zugang.txt` (außerhalb des Repos) und in Coolify, nie in Berichten oder im Repo.
- **Coolify:** Projekt Digital-Perfect-Hub, neue Umgebung `preview`, eigene Anwendung „Digital-Perfect Premium-Vorschau temporaer design/premium-home“. Nixpacks, Branch `design/premium-home`, Commit fest auf `ed65819`, Auto-Deploy aus, Preview Deployments aus, Port 80. Install `bun install`, Build `sed -i '/SERVICE_ROLE_KEY/d' .env && bun run build` (entfernt die Zeile mit dem privilegierten Schlüssel aus der Build-Kopie der `.env`), Publish `/dist`. Keine eigenen Umgebungsvariablen. Die Produktionsanwendung (Umgebung `production`) wurde nicht verändert: letztes Deployment 2026-09-11 mit `b312415`, Bundle weiter `index-CRisdGjb.js`.
- **DNS (von Markus gesetzt):** `A preview → 87.106.91.56`, nur DNS (nicht proxied), wie `prerender.digital-perfect.com`. Nach dem Eintrag wurde nur die Vorschau-Anwendung neu gestartet; danach gültiges Let's-Encrypt-Zertifikat für `preview.digital-perfect.com` (bis 2027-02-05, Erneuerung automatisch über Traefik).
- **Prüfung online (Desktop 1440 px, Mobile 390 px):** ohne Zugang und mit falschem Passwort 401, mit Zugang 200, `http` leitet auf `https` weiter. Kein horizontales Überlaufen, Schriften Big Shoulders Display, JetBrains Mono und Inter geladen, 5 von 5 Bildern, alle Menüpunkte und CTAs springen zum Ziel, Studio-Monitor-Tabs funktionieren, mobiles Menü öffnet, schließt und springt. `/?design=classic` zeigt die bisherige Startseite. Keine Konsolen- oder Seitenfehler, keine fehlgeschlagenen Anfragen. Schreibende Anfragen waren nur zwei lesende RPC-Aufrufe (`resolve_site_by_hostname`, `get_public_support_settings`); kein `leads`-Insert, kein `track-view` (Cookie-Banner: nur essenzielle).
- **Vorfall und Gegenmaßnahme:** Beim Prüfen hat das Playwright-Werkzeug einmal die Zugangsdaten (base64) in seiner Ausgabe angezeigt. Das Skript wurde gelöscht und das Passwort in Coolify ausgetauscht; das alte wird mit 401 abgelehnt. Der Austausch hat in der Vorschau-Anwendung einen zusätzlichen Build desselben Commits ausgelöst.
- **Grenzen:** Die Vorschau nutzt die Produktions-Supabase. Ein Absenden des Formulars oder Zustimmen zu Analyse-Cookies würde echte Daten schreiben und ist technisch nicht gesperrt, nur organisatorisch. Kein `X-Robots-Tag` (Coolify-Labels schreibgeschützt); gegen Indexierung schützt das Passwort, denn alle Aufrufe ohne Zugang liefern 401.
- **Aufräumen nach der Abnahme:** Anwendung in Coolify stoppen oder löschen (Umgebung `preview`) und den DNS-Eintrag `preview` entfernen.

---

## 2026-09-11 — Kontaktorientierte Startseite im Stil der Referenzseite

**Auslöser:** Analyse der beiden Bildschirmaufnahmen und der Live-Seiten von Digital-Perfect und LeventElci.de. Die neue Startseite soll Levents klare Editorial-Struktur und persönliche Ansprache aufnehmen, die Digital-Perfect-Farben behalten und Preise/Produkte zunächst vollständig aus dem Einstieg entfernen.

### Erledigt: neue Startseitenvariante für Digital-Perfect

- `src/components/ContactHomepage.tsx` + `src/styles/contact-homepage.css`: neue kontaktorientierte Homepage mit dunklem Hero, großem Gründerfoto, drei Leistungsfeldern, vorhandenen Kundenstimmen, persönlichem Founder-Abschnitt, drei Ablauf-Schritten, FAQ und Kontaktabschluss.
- `public/markus-schulz-gruender-ceo-digital-perfect.webp`: vom User bereitgestelltes neues Gründerfoto im Hero eingebunden.
- `src/lib/contact-homepage.ts`: validierbares, mandantenbezogenes Content-Modell mit kontaktorientierten Defaults. Es aktiviert sich standardmäßig nur für die Digital-Perfect-Site (`DEFAULT_SITE_ID`); andere Mandanten bleiben auf dem bisherigen Homepage-Renderer.
- `src/pages/Index.tsx`: neue Variante wird vor dem bisherigen Abschnittsrenderer geladen; Hero-Preload wird für die Kontaktvariante übersprungen.
- `src/components/Header.tsx` und `Footer.tsx`: neue Homepage kann eigene Anker-Navigation und Kontakt-CTA übergeben.
- `src/components/ContactSection.tsx`: neue Variante entfernt die Pflicht-Paketauswahl und speichert nur optionales Anliegen; `budget` bleibt bei dieser Variante `null`. Formularlabels sind mit `htmlFor`/`id` und Autocomplete versehen; Datenschutzlink ist sichtbar.
- `src/components/admin/homepage/ContactHomepageEditor.tsx` und `src/pages/admin/AdminHomepage.tsx`: Inhalte der Kontaktvariante sind im Admin editierbar. Das alte Layout bleibt als aufklappbarer Legacy-Bereich erreichbar.

### Bewusste Entscheidungen

- Preise, Paketnamen und Produktkarten werden in der neuen Startseite nicht gerendert. Auch Menü, Ablauf, Formular und FAQ verwenden keine Paketlogik.
- Kundenstimmen werden aus der vorhandenen Testimonials-Tabelle geladen; solange dort keine sichtbaren Datensätze liegen, werden die bestehenden Default-Stimmen genutzt.
- Fotoquelle ist der vom User bereitgestellte lokale Pfad `/markus-schulz-gruender-ceo-digital-perfect.webp`, damit kein externer Upload erforderlich ist.
- Foto-Alttext, Fotoanzeige, Navigation, Leistungen, FAQ, Founder-Text und Kontakttexte sind über `home_contact_page` editierbar.

### Prüfung

- Lokale Desktop-Vorschau geprüft: Hero, Bild, Kontaktnavigation, Leistungs- und Kontaktabschnitt sichtbar; kein horizontales Überlaufen.
- Mobile Vorschau bei 390 px geprüft: Menü öffnet, Anker-Navigation schließt wieder, `scrollWidth` entspricht der Viewportbreite, Preise/Paketbegriffe fehlen im neuen `main`.
- `npm run build` erfolgreich.
- `vitest run` erfolgreich: 3 Testdateien, 8 Tests.
- Gezieltes ESLint auf geänderten React/TypeScript-Dateien erfolgreich.
- Vollständiger TypeScript-Check enthält weiterhin 109 bereits vorhandene Fehler; Vergleich gegen den Baseline-Stand zeigt keine neuen Fehler.

### Offen vor Veröffentlichung

- Änderungen müssen im Repository committed und über den vorhandenen Deployment-Weg veröffentlicht werden.
- Vor Veröffentlichung im Admin einmal speichern und die tatsächliche Formularzustellung in der Zielumgebung prüfen.
- Standortangabe „Linz“/„Wien“ und rechtliche Seiten bleiben bestehende Content-/Geschäftsangaben und wurden nicht erfunden oder automatisch geändert.

---

## 2026-08-24 (Folge-Session) — Footer + Kicker-Badge Dark-on-Dark Fixes

**Auslöser:** Fortführung der vorherigen Session (Kontext-Limit). User hatte Screenshot gesendet der deutlich unsichtbare (dunkle) Schrift im Footer und auf der Startseite zeigte.

### Erledigt: Footer.tsx — Headings orange, Logo-Text weiß

`src/components/Footer.tsx`:
- Alle 3 Spalten-Überschriften (`h4`: Navigation, Rechtliches, Kontakt) hatten kein explizites Farbattribut und erbten `var(--hero-headline)` aus `.footer-shell` — im Live-DB-Setup dunkel auf dunkelblau.
- Fix: `style={{ color: "var(--theme-primary-hex)" }}` zu allen drei `h4` Elementen ergänzt → jetzt immer orange.
- Logo-Text im Footer: Frühere Farb-Logik deckte `#0A1842` (navy) nicht ab → Schrift wurde unsichtbar dunkel auf dunkel. Fix: immer `style={{ color: "#FFFFFF" }}` im Footer (Footer-Hintergrund ist immer dunkelblau).
- `tsc --noEmit` sauber, auf User-PC geliefert.

### Erledigt: index.css — Kicker-Badges auf dunklen Sections fixiert

Problem: `.homepage-style-scope .section-label` fiel auf `var(--surface-card)` als Hintergrund und `var(--surface-card-text)` als Textfarbe zurück. In dunklen Sections (z.B. „Pakete für KMU") überschreibt das Section-Style-System `--surface-card` auf die Kartenfarbe (oft ebenfalls dunkelblau) → Badge-Schrift unsichtbar.

Fix in `index.css` Zeile 928ff:
```css
.homepage-style-scope .section-label {
  background: var(--homepage-badge-bg, color-mix(in srgb, var(--theme-primary-hex, #FF6B2C) 12%, transparent));
  color: var(--homepage-badge-text, var(--theme-primary-hex, #FF6B2C));
  border-color: var(--homepage-badge-bg, color-mix(in srgb, var(--theme-primary-hex, #FF6B2C) 30%, transparent));
}
```
→ Wenn `--homepage-badge-bg/text` nicht via DB gesetzt: immer orange (auf dunkel UND auf hell lesbar).
→ Gilt universell für alle Sections: SeoPackagesSection, WebdesignPackagesSection, TestimonialsSection, AboutFounderSection, etc.
- Auf User-PC geliefert.

### Push ausstehend

Alle Änderungen wurden auf dem PC des Users gespeichert. User muss im Repo noch `git add` + `git commit` + `git push` ausführen (Cloud-Session hat keinen Push-Zugriff auf `digital-perfect-hub/turbo-digital-launch`).

### Noch offen

Gleiche wie vorherige Session, plus:
- Browser-Audit wurde unterbrochen (Browser-Renderer fror mehrfach ein) — restliche Sections nach den Paketen nicht vollständig gesehen. Der CSS-Fix deckt alle `homepage-style-scope` Sections universell ab, aber visuelle Verifikation nach dem Push empfohlen.
- Hero-Bild / visuelles Element noch ausstehend.

---

## 2026-08-24 — Design-Session: Markus-Foto entfernt, Design-Analyse durchgeführt

**Auslöser:** User bat um vollständigen Design-Audit von digital-perfect.com (Browser-Screenshot von oben bis unten) und danach Umsetzung der Fixes — insbesondere alle Bilder von Markus temporär entfernen während die Website fertig designt wird.

### Erledigt: Markus-Foto aus AboutFounderSection entfernt

`src/components/AboutFounderSection.tsx`:
- Import `founderPhoto from "@/assets/dp-hero-markus.png"` entfernt
- `<img>`-Tag durch gestalteten Navy/Orange-Placeholder mit Initialen „MS" ersetzt
- Layout (2-Spalten-Grid) und alle Animationen bleiben unverändert erhalten
- Placeholder kann jederzeit durch ein neues Foto via `<img src={...}>` ersetzt werden — kein weiteres Refactoring nötig
- `tsc --noEmit` sauber

**Asset `src/assets/dp-hero-markus.png` bleibt im Repo** — nur der Import/die Verwendung wurde entfernt. Kann bei Bedarf auch aus dem Repo gelöscht werden (git rm), wurde aber bewusst noch behalten.

### Design-Audit Erkenntnisse (noch nicht umgesetzt — nächste Schritte)

Aus dem Browser-Screenshot-Audit ergaben sich folgende priorisierte Punkte:

1. **Portfolio-Sektion fehlt auf der Startseite** — `PortfolioSection.tsx` existiert im Code, ist aber nicht sichtbar verlinkt/beworben. Echte Website-Beispiele (Screenshots mit Link) sind der wichtigste Trust-Faktor für eine Webdesign-Agentur.
2. **Testimonial-Avatare generisch** — oranges Kreis-Icon statt echter Fotos/Logos. Mindestens Firmenlogos oder Initialen-Avatare wären glaubwürdiger.
3. **Footer Social-Links nicht konfiguriert** — Code in `Footer.tsx` unterstützt `social_instagram_url` / `social_linkedin_url`, aber in `global_settings` nicht gesetzt. Fix: Supabase → `global_settings` → `social_instagram_url` + `social_linkedin_url` eintragen (kein Code-Change nötig).
4. **Hero ohne visuelles Element** — reiner Text auf Navy-Hintergrund. Ein Website-Mockup oder Grafik würde den ersten Eindruck stark verbessern.
5. **Zu viel Fließtext in vielen Sektionen** — Texte kürzen, mehr Weißraum. Kein Code-Fix, Admin-Content-Aufgabe.
6. **Footer-Tagline** (`global_settings.footer_description`) passt tonal nicht zur ehrlichen Markenstimme — klingt zu generisch/reißerisch. Admin-Content-Fix.
7. **Standort-Inkonsistenz Footer/Site** — Footer zeigt „Wien", Rest der Seite positioniert sich auf „Linz". Aus vorheriger Session bekannt, noch nicht entschieden ob beabsichtigt.

### Noch offen aus Vorsessions
- Impressum/Datenschutz/AGB komplett leer (reales rechtliches Risiko — User muss echte Daten eintragen)
- Cloudflare `index.html` Cache-TTL (kein Code-Fix möglich, nur Coolify/Cloudflare-Einstellung)

---

## 2026-08-22 (vierte Session) — Optischer Full-Page-Audit: Weiß-in-Weiß-Bug gefixt (Code, ungepusht), Impressum/Datenschutz/AGB komplett leer entdeckt

**Auslöser:** User bat um optischen Check von digital-perfect.com und was noch zu fixen ist. User hatte den Weiß-in-Weiß-Textbug bereits vorher gemeldet (nicht in PROGRESS.md protokolliert gewesen).

**Tool-Hinweis:** Der Browser-Pane-Screenshot brach in dieser Session bei jedem Scroll zuverlässig zusammen (blank/Tearing), unabhängig von Wheel- vs. JS-Scroll oder Wartezeit — Ursache unklar (evtl. Pane-Visibility im Host). Ein frischer Tab (`tabs_create`) hat es zuverlässig behoben. Falls das erneut auftritt: nicht lange mit Wait/Retry kämpfen, sondern sofort neuen Tab versuchen.

### Gefixt: Cream-auf-Cream-Text in 3 Preis-/Hinweis-Boxen (Code, `tsc`+Build sauber, live im Dev-Server verifiziert, NOCH NICHT gepusht)
Root Cause: `.surface-section-shell .text-muted-foreground { color: var(--surface-section-muted) !important; }` (index.css:749) erzwingt sektionsweit Creme-Text (korrekt für den dunklen Sektions-Hintergrund), bricht aber lokale helle Boxen (`bg-[#FAF6EE]`) innerhalb dunkler Sektionen, die diese Klasse ohne das etablierte Schutzmuster `dp-blue-card-surface` (index.css:2059ff, exakt für „weiße Cards in dunklen Sektionen" gebaut) verwenden. Betraf:
- `SeoPackagesSection.tsx` „Wichtig:"-Box (Zeile 171): Fließtext nach dem Label war unsichtbar.
- `SeoPackagesSection.tsx` mobile Paket-Detailkarte (Zeile 206, `.mobile-package-tab-card`): Beschreibung, „Monatlich ab"-Label, Intervall, Steuerhinweis alle unsichtbar — nur Titel und Preis waren zu sehen.
- `WebdesignPackagesSection.tsx` dieselbe Stelle (Zeile 196): „Fixpreis ab"-Label, „netto", Steuerhinweis unsichtbar.

Fix: `dp-blue-card-surface` (bzw. zusätzlich `dp-blue-card-border` bei der „Wichtig:"-Box) zu den drei Elementen ergänzt — gleiches Muster, das an anderen Stellen in denselben Dateien schon funktioniert. Kein CSS geändert, nur fehlende Klassen ergänzt.

**Noch offen:** Fix ist nur lokal committed-fähig, nicht gepusht — User-Entscheidung ausstehend, ob jetzt gepusht werden soll.

### Größter Fund: Impressum, Datenschutz und AGB sind auf der Live-Seite komplett leer (nur Platzhaltertext)
Per SQL gegen `legal_pages` (site_id `00000000-0000-0000-0000-000000000001`, zuletzt geändert 2026-03-22, seither nie befüllt) verifiziert: alle drei Seiten enthalten nur generischen Platzhalter à la „Bitte pflege diese Seite im Admin unter Recht & SEO" / „Bitte ergänze Firmenname, Anschrift und Kontaktangaben." Kein echter Firmenname, keine Adresse, keine UID, kein echter Datenschutz- oder AGB-Text — das bei einer live laufenden Website mit aktivem Kontaktformular (inkl. Datenschutz-Einverständnis-Checkbox, die auf die nicht existente Datenschutzerklärung verweist). Das ist ein reales rechtliches Risiko (Impressumspflicht § 5 TMG/MedienG, DSGVO), kein Code-Bug — Fix erfordert echte, vom User bereitzustellende Geschäftsdaten (Firmenname/Rechtsform, Adresse, UID, echter Datenschutz-/AGB-Text), eintragbar über Admin → Recht & SEO. Nicht selbst ausgefüllt, da diese Angaben nicht erfunden werden dürfen.

Separat auffällig: `global_settings.imprint_address` = literal `"222222222222222222"`, `imprint_contact` = `"333333333333333333333333333333"` — offensichtliche Platzhalter-Testdaten. Werden aber laut Footer.tsx nur als Fallback genutzt, wenn `footerContactItems` leer ist — die Live-Seite zeigt tatsächlich „Wien, Österreich" / hello@digital-perfect.com, kommt also aus einem anderen, tatsächlich befüllten Feld (nicht abschließend identifiziert, welches).

### Content-Inkonsistenz: Footer sagt „Wien", ganze Seite positioniert sich auf „Linz"
Footer zeigt „Standort: Wien, Österreich", während Title-Tag, Hero („SEO & KI-OPTIMIERUNG AUS LINZ") und das Local-SEO-Premium-Paket („für Linz und Umgebung") durchgängig Linz als Positionierung nutzen. Kann legitim sein (rechtlicher Sitz Wien, Zielmarkt Linz/Oberösterreich) — nicht verifiziert, ob beabsichtigt oder Versehen. Ebenfalls die Footer-Tagline „Premium Webdesign, SEO und digitale Vertriebsmaschinen für Agenturen und Brands, die den Standard setzen wollen." wirkt tonal generischer/reißerischer als die sonst persönliche, ehrliche Copy der Seite („keine Fake-Garantien", Markus-persönlich-Ton) — beides DB-Content (`global_settings.footer_description`), kein Code.

### Kleinere Beobachtung (kein Fix nötig, nur Politur-Idee)
Alle 5 Karten in „Warum Digital-Perfect" (01–05) nutzen dasselbe generische Häkchen-Icon statt themenspezifischer Icons.

### Als Fehlalarm ausgeschlossen
Eine zunächst grau wirkende Karte im WhyChoose-Bereich war nur ein Screenshot-Kompositing-Artefakt (siehe Tool-Hinweis oben) — `getComputedStyle` bestätigte korrektes Navy. Gründer-Foto (`dp-hero-markus.png`) ist vorhanden und rendert korrekt, wurde beim ersten Scroll-Durchlauf nur übersprungen. Sektionsfarb-Rhythmus (Navy/Creme-Wechsel) ist sauber, exakt 2 Farben, keine Grau-Reste.

---

## 2026-08-22 — Offene Punkte aus Vorsession abgearbeitet (LIVE, VERIFIZIERT), Cache-Fix und Admin-Farben weiter offen

**Status: Code-Fix gepusht (Commit `5ecd024`), zwei Live-DB-Korrekturen angewendet, gegen laufenden Dev-Server verifiziert (Screenshot-Tool in dieser Session nicht verfügbar — Verifikation über `getComputedStyle`/DOM statt Pixel-Vergleich).**

### CLAUDE.md + PROGRESS.md nachträglich committet
Waren aus der Vorsession (Nutzungslimit-Unterbrechung) noch unstaged. Commit `4248235`, gepusht.

### Echter Live-Bug gefunden und behoben: Nav-Hover-Text-Override
`useGlobalTheme.tsx` überschrieb `--nav-text`/`--nav-hover-text`/`--nav-underline` direkt nach `applyThemeToRoot()` unconditional mit den flachen Legacy-Feldern (`nav_text_color_hex` etc.), wodurch die kontrastsichere Berechnung aus `navigation_theme` (in `theme-settings.ts`, `resolveReadableColor`) für diese drei Werte wirkungslos war — exakt das in der Vorsession als Risiko notierte Feld-Duplikat. Live-DB-Check bestätigte: die Felder waren bereits auseinandergelaufen (`nav_hover_color_hex` flach = `#FF4B2C`, `navigation_theme.hover_text_color` nested = `#FF6B2C`) — die alte Farbe gewann.

Fix: Override-Zeilen für `--nav-text`/`--nav-hover-text` in `useGlobalTheme.tsx` entfernt (Zeilen für `--nav-underline` bleiben, da es dafür kein nested Gegenstück in `navigation_theme` gibt). Ergebnis nach Fix: Hover-Text löst jetzt korrekt über die Kontrast-Sicherheitslogik auf — auf dem hellen Creme-Header ergibt das dunkles Navy (`#0F172A`) statt eines schlecht lesbaren Orange, weil `resolveReadableColor` Orange-auf-Creme unter dem projektweiten `minimumContrast`-Schwellwert verwirft. Das ist beabsichtigtes Verhalten derselben Logik, die auch alle Hero-/Surface-/Button-Farben absichert — keine Regression.

Zusätzlich `nav_underline_color_hex` per SQL von `#FF4B2C` auf `#FF6B2C` vereinheitlicht (letzte off-palette Reststelle aus der 3-Farben-Aufräumung).

TypeScript (`tsc --noEmit`) und `npm run build` sauber. Live im laufenden Dev-Server (Port 8080) verifiziert: `getComputedStyle` auf `document.documentElement` zeigt korrekte Werte, kein Konsolenfehler.

### FAQ-Antwort ergänzt
`faq_items.answer` für "Was ist im Webdesign-Paket enthalten?" wiederholte nur die Frage (bereits in der Audit-Runde vom 21./22.08. notiert). Echten Text ergänzt, Inhalt aus `WebdesignPackagesSection.tsx` (Starter/Business/Premium-Leistungen) abgeleitet, damit er faktisch zum tatsächlichen Angebot passt. Live per Klick auf das Accordion-Item verifiziert.

### Test-Foreninhalte in Sitemap: bereits erledigt
`/forum/kategorie/test` und `/forum/testthread1` existieren nicht mehr in `forum_categories`/`forum_threads` (SQL-Check: leeres Ergebnis). Vermutlich in einer nicht dokumentierten Zwischensession bereinigt oder nie live gegangen. Keine Aktion nötig.

### Noch offen — genuine Blocker, kein Code-Fix möglich
1. **Cloudflare-/Nixpacks-Cache auf `index.html`**: `cloudflare-worker/worker.js` cacht selbst nur prerenderte Bot-Antworten (`shouldPrerender`-Zweig); normale Besucher-Requests gehen unverändert per `fetch(request)` durch zum Origin. Die 4h-Cache-Wirkung kommt also entweder aus Cloudflares Zone-Einstellungen (Browser Cache TTL / Cache Level) oder aus dem Cache-Control-Header, den Coolifys Nixpacks-Static-Server für `index.html` mitschickt — kein Nginx-/Nixpacks-Config im Repo (nur in Coolify-UI), kein Cloudflare-Dashboard-Zugriff aus dieser Session heraus möglich. **Konkreter Fix (vom User oder mit Coolify/Cloudflare-Zugriff auszuführen):** `index.html` mit `Cache-Control: no-cache` (oder kurzem `max-age`) ausliefern, während gehashte Assets (`/assets/*.js`, `*.css`) weiterhin lang gecacht werden dürfen — verhindert das Zeitfenster mit kaputtem Ladebildschirm nach jedem Deploy. In Coolifys Nixpacks-Static-Konfiguration oder per Cloudflare Cache Rule für Pfad `/` bzw. `/index.html` umsetzbar.
2. **Nginx-/Coolify-Config nicht im Repo versioniert** — gleicher Zugriffs-Blocker wie oben, nur über Coolify-UI einsehbar/änderbar.
3. **Admin-Panel-weite Farbvereinheitlichung**: `global_settings.bg_main_hex` (`#F7F9FC`), `bg_card_hex` (`#FFFFFF`), `text_main_hex` (`#0F172A`), `text_muted_hex` (`#64748B` — genau das in der Vorsession als Problem-Grau benannte Feld), `border_color_hex` (`#D9E2F1`) sind weiterhin off-palette und speisen zusätzlich die Admin-Panel-Tokens (`--background`/`--foreground`/`--border` etc.). User-Entscheidung: bewusst zurückgestellt, da eine Änderung das aktuell helle, funktionierende Admin-Theme beeinflussen würde und einen dedizierten Test-Durchgang über die ~27 Admin-Seiten bräuchte.

### Optischer Gesamteindruck Startseite (diese Session)
Per `getComputedStyle`-Audit über alle `<section>`-Elemente: **jede Section löst exakt auf Navy `#0A1842` oder Creme `#FAF6EE` auf** — keine Grau-/Off-Palette-Reste mehr auf Section-Ebene. `.glass-card`/`.premium-card` bestätigt ohne `backdrop-filter`/`box-shadow` (wie in der Vorsession entfernt); `.dp-blue-card-surface` hat einen bewusst palette-getönten Schatten (Orange+Navy-Mix), keinen generischen Grau-Glow. Einzige Beobachtung ohne Fix-Bedarf: vier Sections in Folge (Testimonials/Kontakt/FAQ + eine weitere) laufen alle in Creme — auf einer sehr langen Scroll-Strecke evtl. etwas eintönig; keine Regression, nur eine Rhythmus-Beobachtung für eine mögliche spätere Iteration.

---

## 2026-08-22 — Farbsystem auf 3 Farben vereinheitlicht + Hero-Rebuild (LIVE, VERIFIZIERT)

**Status: umgesetzt, gepusht (Commit `5d83c0b`), gegen echte Live-Seite in frischem Browser-Tab verifiziert (nicht nur lokal).**

### Auslöser
User-Feedback (per Screenrecording): Header ganz oben auf der Seite transparent/unlesbar, erst nach Scroll weiß. Zusätzlich: Farben wirken inkonsistent, "Grau oder Schimmereffekte" sichtbar. Vorgabe: strikt nur 3 Farben — Navy, grelles Orange, **cremiges Weiß** (nicht reines Weiß). Hero wirkt "zu erschlagend". Zielbild: Profi-Niveau, "verkaufsbereit für 10.000€", Design-Richtung wie leventelci.de.

### Diagnose: Header-Bug war real, aber Ursache war Deploy-Cache, nicht der Code
Direkt nach dem vorherigen Fix (siehe Eintrag darunter) war der Header bei `scrollY:0` bereits korrekt solide (per `getComputedStyle` live verifiziert). Das im Video gezeigte Verhalten (transparent oben, erst nach Scroll solide) passte exakt zum **alten**, bereits gefixten Code-Pfad — kombiniert mit bereits neuen Farben aus der DB (die werden separat/live geladen, nicht mitgecacht). Cloudflare cacht `index.html` 4h — nach jedem Deploy gibt es ein Zeitfenster, in dem Besucher mit gecachter alter `index.html` auf ein nicht mehr existierendes JS-Bundle treffen (Nginx-SPA-Fallback liefert dann `index.html` mit `Content-Type: text/html` statt JS aus → Browser verweigert Ausführung, Seite hängt im Ladebildschirm oder zeigt alten Code). **Noch nicht behoben, nur diagnostiziert** — siehe „Noch offen" unten.

### Ursache für "Farben passen nicht zusammen"
Fünf leicht unterschiedliche Dunkel-Töne gleichzeitig im Einsatz: `hero_theme.background_color` (#0E1F53), `process`-Section (#050B1F), globaler `surface_theme`-Fallback für SEO-/Webdesign-Pakete (#11172A), `bg_main_hex` (#0B1020), Karten-Text in `.dp-blue-card-surface` (#1f2a44) — plus hartcodierte Tailwind-Grautöne (`text-slate-100/300`, `#E2E8F0`, `#A5B4C7`, `#64748B`) für "muted" Text. Einzeln unauffällig, in Summe der Grund für den "stimmt irgendwie nicht"-Eindruck.

**Vereinheitlicht auf exakt 3 Farben:**
- Navy: `#0A1842`
- Orange: `#FF6B2C`
- Creme: `#FAF6EE`
- "Muted"-Text = Navy bzw. Creme bei reduzierter Opazität, keine eigene 4. Grau-Farbe mehr.

### Zwei echte CSS-Bugs gefunden und gefixt (nicht nur Werte geändert)
1. **`index.css` — `.homepage-style-scope { background: var(--homepage-section-bg, inherit); }`**: Bei Sections mit `inherit_theme:true` (SEO-/Webdesign-Pakete) ist `--homepage-section-bg` nie gesetzt → fiel auf `inherit` zurück → erbte die Body-Hintergrundfarbe statt der Surface-Theme-Farbe. Deshalb hatten diese Sections einen anderen Dunkelton als Hero/Ablauf direkt daneben. Fix: Fallback-Kette auf `var(--homepage-section-bg, var(--surface-section, inherit))` erweitert.
2. **`index.css` — `.homepage-style-scope .dp-blue-card-surface { background: #ffffff !important; color: #1f2a44 !important; }`**: Diese zentrale Regel hat jede `bg-white`→Creme-Änderung direkt in `WhyChooseSection.tsx`/`SeoPackagesSection.tsx`/`WebdesignPackagesSection.tsx` wirkungslos gemacht (Komponenten-Edits waren korrekt, wurden aber überschrieben). Falls künftig Kartenfarben in diesen 3 Dateien geändert werden und sich optisch nichts tut: zuerst diese Regel (und die Geschwister-Regeln um `index.css:2058-2088`) prüfen.

### Hero-Rebuild (`HeroSection.tsx`)
- Foto-Hintergrund (generisches "digitales Netzwerk"-Stockbild) entfernt, durch reinen CSS-Gradient (Navy + dezenter Orange-Glow, beides aus Theme-Variablen) ersetzt — jedes Stockfoto hätte die 3-Farben-Regel gebrochen.
- Untere "Proof-Karten"-Zeile entfernt (redundant mit Trust/WhyChoose-Aussagen).
- Padding reduziert (Hero-Höhe von ~1206px auf 960px bei Desktop-1280-Breite).
- Bild-Panel (rechte Spalte mit Kicker/Titel/2 Overlay-Boxen) über `hero_content.show_visual_panel = false` in der DB deaktiviert statt Code gelöscht — bleibt admin-umschaltbar, sobald echte Fotos vorhanden sind (User hat aktuell keine).
- Dabei gefundenen Folgefehler behoben: Grid kollabierte nicht auf eine Spalte, wenn das Bild-Panel aus ist → leere rechte Hälfte. Jetzt bedingt auf `showVisualPanel`.
- `backdrop-filter`/diffuse Glow-Shadows aus `.glass-card`/`.premium-card`/`.premium-dark-card`/`.dark-section .glass-card` entfernt (zentrale, geteilte Klassen — betrifft dadurch gleichzeitig Hero-Stat-Karten, Testimonials, Portfolio, Prozess-Karten).

### Live-Datenänderungen (Supabase, site_id `00000000-0000-0000-0000-000000000001`)
Direkt per SQL geschrieben (nicht nur Code-Defaults — `useSiteSettings`/`useGlobalTheme` lesen live aus der DB, überschreiben Code-Defaults): `site_settings.home_section_styles` (alle Sections), `global_settings.navigation_theme`, `hero_theme`, `surface_theme`, `button_theme`, `hero_content.show_visual_panel`.

### Bewusst NICHT angefasst
`bg_main_hex`/`bg_card_hex`/`text_main_hex`/`text_muted_hex`/`border_color_hex` (globale `global_settings`-Felder) enthalten ebenfalls Off-Palette-Werte, wurden aber nicht geändert — sie speisen Tailwinds globale `--background`/`--foreground`/`--border`-Tokens, die auch im **Admin-Panel** verwendet werden (ungetestet diese Session). Änderung hätte Admin-Lesbarkeit riskiert ohne Verifikation. Falls vollständige Farbvereinheitlichung inkl. Admin-Panel gewünscht: eigener, separat getesteter Durchgang nötig.

### Noch offen
1. **Cloudflare-Cache auf `index.html` (4h TTL)** verursacht nach jedem Deploy ein Zeitfenster mit potenziell kaputtem Ladebildschirm für Besucher mit gecachter alter Seite. Nur diagnostiziert, nicht behoben — Cache-TTL müsste in Cloudflare (oder per Origin-Cache-Control-Header) reduziert werden.
2. Admin-Panel-weite Farbvereinheitlichung (s.o.) nicht gemacht.
3. Legacy-Feld-Duplikat `nav_text_color_hex` (top-level) vs. `navigation_theme.text_color` (nested) — Ersteres gewinnt in `useGlobalTheme.tsx`, überschreibt Letzteres. Betrifft evtl. auch andere `*_hex`-Felder mit Objekt-Pendant — bei künftigen Theme-Änderungen im Hinterkopf behalten.
4. Kein Nginx-/Coolify-Config im Repo (nur in Coolify-UI) — SPA-Routing-Regel und Asset-Caching nicht versioniert.

---

## 2026-08-22 — Header dauerhaft hell/solide statt transparent-über-Hero (GEPUSHT, Commit `bb97302`)

**Status: Fix umgesetzt und gepusht — im Nachgang (s. Eintrag oben) stellte sich heraus, dass ein Nutzer-Video kurz danach noch alten, gecachten Zustand zeigte; der Fix selbst war korrekt.**

Design-Richtung wie leventelci.de: Header sollte immer sichtbar/lesbar sein statt transparent über dem Hero zu schweben und erst nach ~14px Scroll solide zu werden. `Header.tsx`: Scroll-abhängige Umschalt-Logik entfernt, Header nutzt jetzt immer `background: var(--nav-bg)` etc. Dabei Bug gefunden und mitgefixt: mobiles Hamburger-Icon war fest auf eine globale Textfarbe verdrahtet und wäre auf dem neuen hellen Header unsichtbar geworden.

Gleichzeitig erster Teil der Hell/Dunkel-Section-Rhythmus-Umsetzung (Details dazu im Eintrag oben, wurde im nächsten Durchgang nochmal überarbeitet/vereinheitlicht).

---

## 2026-08-21/22 — Vollständiges Projekt-Audit + erste Fixes (LIVE, Commit `9479061`)

**Status: umgesetzt, gepusht, verifiziert.**

### Auslöser
User bat um Analyse des gesamten Projekts + Vergleich mit leventelci.de (Referenz-Agentur-Website) als Vorbild für Struktur/Aufbau. Vollständiger Audit über 3 parallele Explore-Agents (Homepage-Content, SEO/Technik, Backend/SaaS-Architektur) plus direkte Live-Site-Verifikation.

### Wichtigste Audit-Erkenntnisse
- Homepage hatte 17 Content-Blöcke (Hero + 15 Sections + Footer) vs. leventelci.de's ~11 — mehrfache Redundanz in "Warum wir"-Botschaften.
- `sitemap.xml` hatte nur 6 URLs, inkl. Test-/Dummy-Forumsinhalten (`/forum/kategorie/test`, `/forum/testthread1`) — **weiterhin offen, siehe unten.**
- `src/lib/image.ts` umgeht bewusst die kostenpflichtige Supabase Render-API (Kommentar im Code bestätigt das als Kosten-Entscheidung) — Performance-Nachteil in Kauf genommen. **User-Entscheidung: "später entscheiden", nicht angefasst.**
- Kein Code-Splitting: gesamtes Admin-Panel (27 Seiten) im selben Bundle wie die Public-Homepage — 2,7MB JS (~790KB gzip) für jeden Erstbesucher.
- Keine strukturierten Daten (JSON-LD) auf Homepage/CMS-Seiten.
- Multi-Tenant-White-Label-Architektur ist real und sauber gebaut (Hostname-Auflösung, RLS, Stripe-Billing, Onboarding-Wizard) — aber nur **ein** echter Tenant existiert aktuell. Offene strategische Frage, keine Code-Baustelle.
- `testimonials`-DB-Tabelle vermutlich leer — die "echten" Testimonials (Event-Manifest, KRAFTSTAMM, Hochgatterer GmbH, Renate G.) sind der hardcodierte Fallback in `useSiteSettings.ts`, nicht Admin-gepflegte Zeilen. Admin > Testimonials tut aktuell nichts, bis dort ein erster echter Eintrag existiert.

### Umgesetzt
- Bestätigter Live-Bug: Hero-Proof-Zeile zeigte permanent Dev-internen Platzhaltertext ("...damit leere Admin-Daten nicht alles zerstören") — war nie an die DB angebunden, nur hardcodierter Fallback. Text ersetzt (später im Hero-Rebuild komplett entfernt, s.o.).
- 🚧-Emoji im Ablauf-Bereich durch Icon ersetzt.
- Ungenutzte `@tremor/react`-Dependency entfernt.
- Code-Splitting: alle Admin-Routen + Login/Legal/Produkt/Forum-Seiten per `React.lazy`. Ergebnis: Startseiten-JS von ~790KB auf ~299KB gzip.
- JSON-LD ergänzt (Organization + FAQPage auf Startseite, WebPage auf CMS-Seiten) über die bereits vorhandene, nur ungenutzte `structuredData`-Prop von `SEO.tsx`.
- `index.html`-Fallback-Meta (Title/Description/OG) an echte Positionierung angepasst (zeigte vorher noch eine alte "White-Label SaaS"-Botschaft).
- Neue "Über Markus"-Section gebaut: echtes Foto (`dp-hero-markus.png`, lag ungenutzt im Repo), echtes Event-Manifest-Testimonial als Referenz statt Duplikat. Sauber ins bestehende admin-editierbare Section-System eingehängt.

### Noch offen (aus dieser Runde, unverändert Stand heute)
1. Test-Forumsinhalte in der Sitemap unpublishen (`/forum/kategorie/test`, `/forum/testthread1`).
2. Eine FAQ-Antwort wiederholt nur ihre Frage ("Was ist im Webdesign-Paket enthalten?") — echten Text ergänzen.
3. Bild-Render-API-Kosten-/Performance-Tradeoff: User-Entscheidung ausstehend.
4. Echte Case-Study-Zahlen, Kundenlogo-Freigaben, externes Bewertungs-Platform-Badge (Google/ProvenExpert o.ä.) — brauchen User-Input/Assets, keine Code-Aufgabe.
5. Nginx-/Coolify-Config nicht im Repo versioniert.

## 2026-09-11 – Referenzprojekte und Header-Navigation
- Header-Markenlink von SPA-Link auf normalen Startseiten-Link umgestellt, damit ein Klick auf „Digital-Perfect“ die Startseite vollständig neu lädt.
- Kontakt-Homepage um einen visuellen Referenzbereich mit fünf Projektkarten erweitert: Tiertarif, RankScout, Pudel Schulz, Kraftstamm und seaEQ.
- Referenzseiten geprüft und lokale Preview-Screenshots bzw. eine gestaltete Preview für die nicht renderbare Tiertarif-Seite unter `public/references/` abgelegt.
- Karten sind responsiv, verlinken auf die jeweiligen Seiten und öffnen externe Projekte in einem neuen Tab.
- `npm run build` erfolgreich.

## 2026-09-11 – Referenzbilder und Standortkorrektur
- Die vier bereitgestellten Bilder aus `public/references/` direkt den passenden Referenzen zugeordnet.
- Nicht mehr benötigte alte Preview-Dateien und die seaEQ-Referenz entfernt.
- Pudelschulz-Link auf `https://pudelschulz.de/` korrigiert.
- Standort im Footer auf „Österreich“ vereinheitlicht; „Wien“ wird auch bei vorhandenen gespeicherten Footer-Einstellungen nicht mehr angezeigt.
- Tests und Build erfolgreich.

## 2026-09-11 – Referenz-Slider
- Referenzkarten durch einen großen Ein-Projekt-Slider mit Scroll-Snap ersetzt.
- Pfeilnavigation, Positionspunkte und Touch-/Trackpad-Swiping ergänzt.
- Desktop zeigt ein großes zweispaltiges Projektbild, mobil eine optimierte Bild-über-Text-Karte.
- ESLint, Tests und Build erfolgreich.

## 2026-09-11 – Referenz-Slider visuell überarbeitet
- Slider auf eine webgerechte Karussell-Komposition mit eigenem Preview-Rahmen umgestellt.
- Screenshots werden vollständig innerhalb eines Browser-Frames dargestellt, ohne ungewolltes Zuschneiden.
- Browser-Leiste, Schatten, abgerundete Kanten, Farbflächen und dezente Hover-Animation ergänzt.
- Mobile Darstellung auf kompakte, gut lesbare Bild/Text-Karten optimiert.
- Build und ESLint erfolgreich.

## 2026-09-11 – Levent-Elci-Farbpalette übertragen
- Farbwerte aus dem bereitgestellten Levent-Code übernommen: Orange `#FF6B35`, Orange-Highlight `#FF8C42`, Schwarz `#0A0A0A`, Text `#232326`, Muted `#6B6B70`, Soft-Orange `#FFF5F0` und Linien `#ECECEF`.
- Palette auf Hero, Buttons, Proof-Bar, Karten, Referenz-Slider, FAQ, Kontaktbereich und Footer angewendet.
- Bestehende Digital-Perfect-Inhalte, Referenzen und Kontaktfokus unverändert beibehalten.
- Build erfolgreich.

## 2026-09-11 – Farbgewichtung nach Levent-Liveauftritt
- Helle Flächen auf reines Weiß umgestellt.
- Orange `#FF6B35` als kräftige Strukturfarbe für Rahmen, Trenner, Section-Kanten und Slider-Preview verwendet.
- Soft-Orange nicht mehr als großflächigen Hintergrund verwendet; dunkle Kontrastflächen bleiben gezielt für Hero, Founder und Footer erhalten.
- Aktuelle Levent-Seite zur visuellen Abwägung geprüft.

## 2026-09-11 – Launch-Ready Abschnittswechsel
- Videoaufzeichnung geprüft und Abschnittsrhythmus auf Schwarz/Weiß im Wechsel korrigiert.
- Hero bleibt schwarz; Leistungen und FAQ sind jetzt schwarze Kontrastabschnitte, Referenzen, Ablauf und Kontakt bleiben weiß.
- Weiße Schrift in schwarzen Abschnitten und dunkle Schrift in weißen Abschnitten explizit korrigiert.
- Karten, Rahmen, Hover-Zustände und Akzentverläufe an den jeweiligen Hintergrund angepasst.
- Build und ESLint erfolgreich.

## 2026-09-11 – Kontrast- und Abschnittsfehler behoben
- Proof-Leiste („Ein Ansprechpartner“, „Ein klarer Plan“, „Ein gemeinsames Ziel“) auf klar lesbare schwarze Schrift gesetzt.
- Kundenstimmen („Vertrauen entsteht durch gute Arbeit.“) vor den Referenz-Slider verschoben.
- Referenzbereich („Websites, die im Kopf bleiben.“) darunter platziert und als schwarzer Abschnitt mit weißer Überschrift gestaltet.
- Kontakt-Infokarte typografisch stabilisiert.
- Build und ESLint erfolgreich.

## 2026-09-11 – Hero-Porträt sauber integriert
- Porträt im Hero um eine weichgezeichnete, vergrößerte Hintergrundebene ergänzt.
- Vordergrundbild mit transparenten seitlichen und unteren Verläufen integriert, damit es sauber in den schwarzen Hero übergeht.
- Desktop- und Mobile-Positionierung separat optimiert.
- Caption und Bild-Layer z-index-sicher gestapelt.
- Build und ESLint erfolgreich.

## 2026-09-11 – Hero-Rechtsfläche gestaltet
- Leeren rechten Hero-Bereich als bewusstes Gestaltungselement ausgebaut.
- Vertikale Akzentlinie, Index-Anzeige und kompakte Digital-Perfect-Leistungskarte ergänzt.
- Die Elemente liegen über dem weich verlaufenden Bildhintergrund und füllen die rechte Fläche ohne den Hero-Text zu überlagern.
- Build und ESLint erfolgreich.
