# Chat-Server für FachByte

Ein kleiner Cloudflare Worker. Er nimmt Fragen aus dem KI-Chat an und lässt sie von einem KI-Modell bei Cloudflare
(Workers AI, Modell Gemma) beantworten. Ohne diesen Server ist der KI-Chat in FachByte unsichtbar.

- **Kosten:** 0 €. Der Tarif „Workers Free“ braucht keine Kreditkarte. Das kostenlose Kontingent (10.000 Neurons pro
  Tag) gilt für alle Nutzer zusammen. Ist es verbraucht, antwortet der Server mit „limit“, und die App bietet ChatGPT,
  Claude oder Gemini an.
- **Datenschutz:** Der Server speichert nichts und protokolliert keine Fragen.
- **Schutz:** Anfragen nur von der FachByte-Seite, höchstens 10 pro Minute und Anschluss, feste Grenzen für Länge und
  Inhalt. Die Herkunft lässt sich außerhalb eines Browsers fälschen. Schlimmstenfalls ist dann das Tageslimit weg,
  Kosten entstehen nicht.

## Einrichten

1. Konto auf [dash.cloudflare.com](https://dash.cloudflare.com/sign-up) anlegen, Tarif **Free**. Keine Zahlungsdaten
   eintragen. Zwei-Faktor-Anmeldung einschalten.
2. **Workers & Pages** öffnen. Fragt Cloudflare nach einer Subdomain für `workers.dev`: Sie ist öffentlich sichtbar,
   also keinen echten Namen nehmen.
3. **Create application**, GitHub verbinden und nur das Repository `fachbyte` freigeben.
4. Einstellungen: Name `fachbyte-chat`, Production branch `main`, Root directory `chat-server`, Build command leer,
   Deploy command `npx wrangler deploy`. Dann **Deploy**.
5. Die Adresse `https://fachbyte-chat.….workers.dev` in `chat.config.ts` eintragen und zusammenführen. Ab dann ist der
   KI-Chat auf der Website sichtbar.

Ausschalten: `CHAT_URL` in `chat.config.ts` wieder leeren.

## Prüfen

```bash
npm ci && npm run check   # im Ordner chat-server: baut den Server, ohne ihn zu veröffentlichen
npm test                  # im Hauptordner: prüft auch diesen Server
npm run test:chat         # im Hauptordner: Chat im Browser mit diesem Server und nachgestellter KI
```
