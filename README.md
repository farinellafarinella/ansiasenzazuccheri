# Ansia senza zuccheri

Il lettore include otto tavole verticali ricavate dalle quattro doppie pagine del PDF originale, disponibile in assets/ansia-senza-zuccheri.pdf. Le immagini sono in assets/capitolo-01. Su smartphone è disponibile lo zoom del browser. Logo e copertina ufficiali sono in assets/logo.png e assets/copertina-volume-1.png. Font: Fredoka per i titoli, Nunito per i testi, caricati da Google Fonts con fallback di sistema.

## Pubblicazione su GitHub Pages

1. Crea un repository GitHub e carica tutti i file, mantenendo le cartelle.
2. Nelle impostazioni del repository apri **Pages**.
3. Seleziona **Deploy from a branch**, scegli il branch che contiene i file (normalmente `main`), cartella **/ (root)**, quindi salva.
4. Attendi la pubblicazione e apri il collegamento mostrato da GitHub.

Il sito è pubblico. Non include account, pagamenti o un pannello di caricamento: aggiorni i contenuti modificando i file nel repository. Il punto di lettura viene salvato solo nel browser utilizzato. I caratteri sono caricati da Google Fonts, con caratteri di sistema come alternativa.

## Recensioni

Il modulo è collegato a Formspree: https://formspree.io/f/xdezwlbe. Gli invii sono abilitati via JavaScript. Per attivarli, configura REVIEW_ENDPOINT in app.js con un endpoint HTTPS che accetti FormData e risponda con uno stato HTTP di successo solo dopo aver ricevuto la recensione. Il servizio deve supportare CORS. Verificare un invio reale prima della pubblicazione. Le recensioni non vengono pubblicate automaticamente sul sito.

## Pubblicazione manuale delle recensioni

1. Leggi la recensione nel pannello Formspree e verifica il consenso alla pubblicazione (`publication_consent: yes`).
2. Apri `recensioni.js` e aggiungi nell’elenco una voce con `nome`, `voto` (intero da 1 a 5) e `testo`. Usa il formato commentato nel file, con stringhe JavaScript valide.
3. Se manca il nome, usa `Lettore anonimo`. Non pubblicare email o dati sensibili.
4. Carica il file aggiornato su GitHub: la recensione apparirà dopo il completamento della pubblicazione Pages.

Gli invii di Formspree non vengono pubblicati automaticamente. Non sono presenti recensioni inventate. Per rimuovere una recensione basta eliminare la relativa voce e ripubblicare.

## Le vostre domande

Il modulo utilizza lo stesso endpoint Formspree delle recensioni. Il campo `tipo` distingue “Domanda all’autore” da “Recensione”. Entrambi condividono il limite di invii del piano. Nessun invio viene pubblicato automaticamente.

Per rispondere, leggi la domanda in Formspree, verifica `publication_consent: yes` e inserisci nome, domanda e risposta in `domande.js`, seguendo il formato commentato. Carica poi il file aggiornato su GitHub. Non pubblicare dati sensibili. Le risposte sono pubbliche sul sito; non vengono inviate privatamente. Per rimuoverle elimina la relativa voce e ripubblica.
