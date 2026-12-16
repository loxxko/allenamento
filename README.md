# Registro allenamento

App web personale per registrare serie, carichi, RIR e recuperi e seguire la progressione.
Si installa sulla schermata Home dell'iPhone e funziona anche senza rete.
Non ha server né account: i dati restano solo sul telefono.

## Pubblicarla

**GitHub Pages**

1. Crea un repository pubblico chiamato `allenamento`.
2. Carica nella radice tutti i file di questa cartella.
3. In Settings, Pages scegli "Deploy from a branch", poi `main` e `/ (root)`, e salva.
4. Dopo qualche minuto l'app è su `https://TUONOME.github.io/allenamento/`.

**Netlify**: trascina la cartella o lo zip su https://app.netlify.com/drop e collega subito il sito a un account.

Scegli un indirizzo e non cambiarlo: l'archivio del telefono è legato all'indirizzo.

## Installarla sull'iPhone

1. Apri l'indirizzo in Safari.
2. Tocca Condividi, poi "Aggiungi alla schermata Home". Lascia attivo "Apri come app web".
3. Aprila dall'icona una volta con la rete attiva, poi funziona anche offline.
4. Inserisci i dati solo lì: Safari e l'app installata hanno archivi separati.

## Backup

Storico, Dati e backup, Salva backup. Il file contiene tutto e si reimporta dalla stessa pagina.
Eliminare l'app dalla schermata Home può eliminare anche i dati: prima salva un backup.

## File che si possono importare

- Backup `.json` dell'app.
- CSV esportato dall'app o dal registro precedente.
- Indicazioni: `{"type":"indicazioni","day":"A","text":"...","targets":{"panca":{"kg":57.5,"reps":[6,6,6],"note":"..."}}}`
- Scheda nuova: `{"type":"scheda","plan":{"v":5,"days":{...}}}`, con `v` più alto di quello attuale. Non cambiare gli `id` degli esercizi: legano lo storico.

## Aggiornarla

Modifica i file, alza il numero di versione `APP` in `app.js` e il nome `CACHE` in `sw.js`, poi ricarica tutto.
L'app mostra "È pronta una nuova versione". Lo storico non cambia.

## File

`index.html` pagina, `app.js` codice e scheda, `app.css` stile, `sw.js` uso offline, `manifest.webmanifest` e `*.png` installazione e icona, `*.woff2` caratteri Barlow (licenza in `OFL.txt`).
