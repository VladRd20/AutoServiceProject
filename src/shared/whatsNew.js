// "Ce e nou" - lista schimbarilor pe care le vede UTILIZATORUL, afisata o singura
// data dupa fiecare actualizare (si oricand din meniul "Ce e nou").
//
// REGULI (verificate de tests/whatsnew.test.js):
//  * Doar ce se vede sau se simte in aplicatie: functii noi, ecrane, mesaje,
//    comportamente schimbate, probleme rezolvate pe care utilizatorul le-ar fi
//    observat. NIMIC despre cod, teste, dependente, refactorizari, CI, backend.
//  * Text scurt, in romana, la persoana a II-a, fara jargon ("fisiere JSON",
//    "cache", "IPC", "migrare" etc. nu au ce cauta aici).
//  * Cea mai noua versiune prima. La fiecare versiune noua (package.json) se
//    adauga aici o intrare - altfel testele pica si versiunea nu se poate publica.
//  * `tip`: 'nou' (functie noua) | 'imbunatatit' | 'rezolvat'.

export const WHATS_NEW = [
  {
    version: '0.9.5',
    date: '2026-12-25',
    titlu: 'Sumar mai scurt și activare mai clară',
    items: [
      { tip: 'imbunatatit', text: 'Când fișa nu are reducere, sumarul arată doar piesele, lucrările și totalul final. Butonul „Adaugă reducere” deschide câmpurile de reducere.' },
      { tip: 'imbunatatit', text: 'Ecranul de activare a licenței este mai clar: cheia se vede mai bine, iar o cheie greșită este marcată cu roșu.' },
      { tip: 'nou', text: 'Pe ecranul de activare poți apăsa Ctrl+Enter după ce ai lipit cheia.' }
    ]
  },
  {
    version: '0.9.4',
    date: '2026-11-28',
    titlu: 'Câmpuri mai clare și notificări mai liniștite',
    items: [
      { tip: 'imbunatatit', text: 'Textul scris în câmpuri folosește acum același font ca restul aplicației.' },
      { tip: 'imbunatatit', text: 'Exemplele din câmpurile goale încep cu „ex:”, ca să nu pară valori reale.' },
      { tip: 'imbunatatit', text: 'Sumele apar peste tot în același format (de ex. 1 356,00 lei), iar „lei” nu mai trece pe rândul următor.' },
      { tip: 'imbunatatit', text: 'Câmpurile completate greșit sunt acum marcate vizibil cu roșu.' },
      { tip: 'imbunatatit', text: 'Notificările apar deasupra barei de jos și nu mai acoperă butonul „Finalizează fișa”.' },
      { tip: 'imbunatatit', text: 'Indicatorul de salvare automată rămâne liniștit: nu mai clipește la fiecare salvare.' },
      { tip: 'imbunatatit', text: 'O actualizare este anunțată o singură dată, cu butonul „Mai târziu” dacă nu vrei să o faci acum.' },
      { tip: 'imbunatatit', text: 'Fișele recente se deschid cu un clic pe card, iar acțiunile apar când treci cu mouse-ul peste ele.' },
      { tip: 'imbunatatit', text: 'Rezultatele din Ctrl+K sunt mai compacte: vezi mai multe fișe deodată.' }
    ]
  },
  {
    version: '0.9.3',
    date: '2026-11-05',
    titlu: 'Actualizare de siguranță',
    items: [
      { tip: 'imbunatatit', text: 'Aplicația folosește acum o versiune nouă și sigură a motorului ei, cu toate actualizările de securitate la zi.' },
      { tip: 'imbunatatit', text: 'Aplicația este mai bine protejată împotriva modificării fișierelor ei de pe calculator.' },
      { tip: 'rezolvat', text: 'Fereastra „Ce e nou” nu mai apare pe neașteptate peste o fișă la care lucrezi deja.' }
    ]
  },
  {
    version: '0.9.2',
    date: '2026-11-05',
    titlu: 'Aspect nou și lucru mai rapid de la tastatură',
    items: [
      { tip: 'nou', text: 'Aspect reîmprospătat, cu temă luminoasă, întunecată sau după sistem (butonul de temă din bara de sus).' },
      { tip: 'nou', text: 'Ctrl+K deschide căutarea rapidă: fișe, ciorne, mașini și comenzi, totul dintr-un singur loc.' },
      { tip: 'nou', text: 'Apasă ? pentru lista tuturor scurtăturilor de la tastatură.' },
      { tip: 'nou', text: 'Ai șters din greșeală un rând de piesă sau lucrare? Îl poți readuce imediat cu „Anulează”.' },
      { tip: 'imbunatatit', text: 'Prețurile și cantitățile se pot scrie cu virgulă (de ex. 48,5).' },
      { tip: 'imbunatatit', text: 'Din Setări poți alege o afișare compactă, ca să încapă mai multe rânduri pe ecran.' },
      { tip: 'imbunatatit', text: 'Aplicația te avertizează dacă găsește copii în conflict ale fișelor sau numere de fișă duplicate.' },
      { tip: 'rezolvat', text: 'Fereastra aplicației apare de fiecare dată la pornire (uneori rămânea invizibilă).' }
    ]
  },
  {
    version: '0.9.1',
    date: '2026-11-05',
    titlu: 'Mai rapid și mai stabil',
    items: [
      { tip: 'imbunatatit', text: 'Aplicația pornește mai repede, iar copia de siguranță se face la scurt timp după pornire, fără să te încetinească.' },
      { tip: 'imbunatatit', text: 'Pregătirea PDF-ului nu mai blochează fereastra, nici când fișa are multe rânduri.' },
      { tip: 'imbunatatit', text: 'Dacă datele sunt într-un folder sincronizat (OneDrive, Google Drive), salvarea așteaptă mai mult când fișierul e ocupat, în loc să dea eroare.' },
      { tip: 'imbunatatit', text: 'La închidere, aplicația salvează ce era în lucru și se închide fără să rămână blocată.' }
    ]
  },
  {
    version: '0.9.0',
    date: '2026-11-05',
    titlu: 'Date mai bine protejate',
    items: [
      { tip: 'rezolvat', text: 'Dacă descărcarea unei actualizări eșuează, o poți reîncerca imediat, fără să repornești aplicația.' },
      { tip: 'imbunatatit', text: 'Setările și exportul CSV nu mai pot rămâne pe jumătate salvate dacă se oprește curentul sau calculatorul.' },
      { tip: 'imbunatatit', text: 'Restaurarea dintr-o copie de siguranță verifică și curăță datele înainte să le aducă înapoi.' },
      { tip: 'imbunatatit', text: 'Numărul fișei se păstrează corect chiar dacă salvarea este întreruptă.' }
    ]
  },
  {
    version: '0.8.2',
    date: '2026-10-15',
    titlu: 'Pornire și listare mai rapide',
    items: [
      { tip: 'rezolvat', text: 'Verificarea licenței nu mai blochează aplicația pentru o clipă la pornire.' },
      { tip: 'imbunatatit', text: 'Lista fișelor recente se încarcă mai rapid când sunt multe fișe salvate.' }
    ]
  },
  {
    version: '0.8.1',
    date: '2026-10-02',
    titlu: 'Acces mai rapid la fișele vechi',
    items: [
      { tip: 'nou', text: 'Din Căutare și din Istoricul mașinii poți deschide direct în program o fișă veche (cu codurile de piese și notele interne), nu doar PDF-ul ei.' },
      { tip: 'nou', text: 'Din Căutare și din Istoricul mașinii poți porni o fișă nouă cu datele clientului și ale mașinii precompletate.' },
      { tip: 'nou', text: 'Poți genera și deschide un PDF de previzualizare (de exemplu pentru o ofertă), fără să finalizezi fișa.' }
    ]
  },
  {
    version: '0.8.0',
    date: '2026-09-27',
    titlu: 'Mai multe detalii pe fișă',
    items: [
      { tip: 'nou', text: 'La datele mașinii poți introduce capacitatea cilindrică și tipul combustibilului (diesel sau benzină). Apar și pe fișa printată.' },
      { tip: 'nou', text: 'Casetă de note la fiecare fișă. Alegi tu dacă notele apar la printare sau rămân doar în program.' },
      { tip: 'nou', text: 'La piese poți introduce codul piesei. Rămâne doar în program, ca să știi ce piese s-au folosit, și nu se printează pentru client.' }
    ]
  },
  {
    version: '0.7.1',
    date: '2026-09-21',
    titlu: 'Actualizări mai simple, aspect mai unitar',
    items: [
      { tip: 'nou', text: 'Aplicația caută singură versiuni noi, la câteva minute, și te anunță printr-un banner când găsește una. Nu mai trebuie să cauți tu manual.' },
      { tip: 'imbunatatit', text: 'Verificarea manuală a actualizărilor s-a mutat în Setări → Actualizări, unde vezi și versiunea curentă. În bara de sus apare un buton doar când există o actualizare de instalat.' },
      { tip: 'imbunatatit', text: 'Bara ferestrei are acum aceeași temă ca aplicația, în modul deschis și în cel închis.' },
      { tip: 'imbunatatit', text: 'Numărul de înmatriculare are un câmp propriu, cu drapelul Moldovei, în formatul ABC 123.' }
    ]
  },
  {
    version: '0.7.0',
    date: '2026-09-20',
    titlu: 'Mai sigur, mai ușor de folosit',
    items: [
      { tip: 'nou', text: 'Fișele se salvează acum și la închiderea aplicației și când treci pe altă fișă — nu se mai pierd ultimele modificări.' },
      { tip: 'nou', text: 'Fișele șterse ajung în Coșul de gunoi timp de 30 de zile. Le poți recupera imediat cu „Anulează” sau din Setări.' },
      { tip: 'nou', text: 'Fiecare fișă finalizată primește un număr de ordine (de ex. 2026-0001), afișat pe PDF și în căutare.' },
      { tip: 'nou', text: 'Căutare după dată: alegi un interval sau o perioadă rapidă (Luna aceasta, Luna trecută…), cu sau fără text.' },
      { tip: 'nou', text: 'Rapoartele au un interval de date la alegere, iar exportul CSV pentru contabil folosește același interval.' },
      { tip: 'nou', text: 'Câmpuri noi pe fișă: kilometraj și CUI/IDNO pentru clienții firmă.' },
      { tip: 'nou', text: 'Backup și restaurare în Setări: backup imediat, export într-un fișier (de ex. pe stick) și restaurare, fără să se suprascrie fișele existente.' },
      { tip: 'nou', text: 'Setare pentru actualizări automate: se descarcă în fundal și se instalează când închizi aplicația.' },
      { tip: 'imbunatatit', text: 'Dacă o fișă se strică sau dispare din greșeală, aplicația o reface automat din backup și te anunță.' },
      { tip: 'imbunatatit', text: 'Dacă folderul cu fișe (stick, rețea) nu e disponibil, poți lucra în continuare; datele se aduc înapoi automat când revine.' },
      { tip: 'imbunatatit', text: 'Se arată câte caractere mai ai într-un câmp când te apropii de limită.' },
      { tip: 'imbunatatit', text: 'Dacă licența este revocată, aplicația trece în mod doar-citire: îți poți vedea, tipări și exporta în continuare fișele.' },
      { tip: 'rezolvat', text: 'Anularea tipăririi nu mai afișează o eroare.' },
      { tip: 'rezolvat', text: 'Editarea unei fișe mai vechi nu îi mai schimbă data.' },
      { tip: 'rezolvat', text: 'Numerele de înmatriculare cu diacritice (ȘT-12-ȚĂ) apar corect în numele fișierelor.' }
    ]
  }
]

// ---- logica (pura, testata) -------------------------------------------------

export function parseVersion(v) {
  const m = /^(\d+)\.(\d+)\.(\d+)/.exec(String(v || '').trim())
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null
}

// -1 / 0 / 1; o versiune invalida se considera cea mai veche.
export function compareVersions(a, b) {
  const pa = parseVersion(a)
  const pb = parseVersion(b)
  if (!pa && !pb) return 0
  if (!pa) return -1
  if (!pb) return 1
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] < pb[i] ? -1 : 1
  return 0
}

// Intrarile de afisat: mai noi decat `lastSeen` si nu mai noi decat versiunea
// instalata (o intrare "din viitor", pregatita in avans, nu se arata inca).
// Cele mai noi primele. lastSeen gol => doar intrarea versiunii curente.
export function entriesToShow(current, lastSeen, all = WHATS_NEW) {
  const upTo = all.filter((e) => compareVersions(e.version, current) <= 0)
  const sorted = [...upTo].sort((a, b) => compareVersions(b.version, a.version))
  if (!lastSeen) return sorted.filter((e) => compareVersions(e.version, current) === 0)
  return sorted.filter((e) => compareVersions(e.version, lastSeen) > 0)
}

// Ultimele `n` intrari (pentru meniul "Ce e nou"), indiferent de ce s-a vazut.
export function recentEntries(current, n = 5, all = WHATS_NEW) {
  return [...all]
    .filter((e) => compareVersions(e.version, current) <= 0)
    .sort((a, b) => compareVersions(b.version, a.version))
    .slice(0, n)
}
