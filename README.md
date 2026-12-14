# Web programiranje – Projekat 1 (IPI Akademija)

## Opis projekta

Projekat proširuje postojeće web-sjedište IPI Akademije sekcijom **Student Fun Zone**. 
U okviru te sekcije dostupno je šest interaktivnih stranica: Bingo, Kviz, Kanban ploča, Vision Board, Interaktivni Whiteboard i Akvarijum. Šest aplikacija se otvara unutar zajedničkog Student Fun Zone prikaza (iframe okvir), dok je zajedničko zaglavlje i navigacija sajtišta zadržana na roditeljskoj stranici.
Takodjer promijenio sam temu na tamno plavu kako bi se uklapalo uz logo IPI akademije ,te dodao opciju
za prebacivanje u tamni mod podesen u css-u a skriptom ga pozivamo u indeks.html

## Struktura projekta

```text
projekat/
├── index.html
├── popis.html
├── raspored.html
├── StudentFunZone.html
├── bingo.html
├── kviz.html
├── kanban.html
├── visionboard.html
├── whiteboard.html
├── akvarijum.html
├── kontakt.html
├── css/
│   └── izgled.css
├── js/
│   └── projekat-akcije.js
├── slike/
│   └── logo-ipi.png
│   └── marker.png
│   └── pluto.png
│   └── slika1.png
│   └── slika2.png
│   └── slika3.png
│   └── slika4.png
│   └── srce.png
│   └── tecajevi1.png
│   └── tecajevi2.png
│   └── tecajevi3.png
└── README.md
```

## Pokretanje

1. Preuzeti ili klonirati cijeli GitHub repozitorij.
2. Sačuvati strukturu direktorija `css`, `js` i `slike` kako je prikazana iznad.
3. U direktorij `slike` kopirati postojeće slike projekta koje se koriste u HTML-u (npr. `logo-ipi.png`, `tecajevi1.png`, `tecajevi2.jpg`, `tecajevi3.jpg` i `srce.jpg`).
4. Otvoriti `index.html` u modernom web pregledniku. Za pouzdan rad svih funkcija preporučuje se lokalni server (npr. VS Code Live Server).
5. U navigaciji otvoriti **Student Fun Zone**, a zatim izabrati željenu aplikaciju. Aplikacija se prikazuje u okviru zajedničke stranice; dugme **Zatvori aplikaciju** vraća na pregled svih aplikacija.

## Funkcionalnosti

### Bingo
- Interaktivna Bingo aktivnost za studente.

### Kviz
- Interaktivni kviz i provjera odgovora.

### Kanban ploča
- Organizacija zadataka u kolonama To Do, In Progress i Done.
- Dodavanje i premještanje kartica metodom drag and drop.
- Izvoz ploče u PNG i PDF te priprema e-mail poruke.

### Vision Board
- Dodavanje bilješki, slika i citata na radnu ploču.
- Pomjeranje i brisanje elemenata.
- Čuvanje sadržaja u `localStorage`, PNG/PDF izvoz i priprema e-mail poruke.

### Interaktivni Whiteboard
- Crtanje po platnu, izbor boje i debljine četke, gumica i brisanje sadržaja.
- PNG/PDF izvoz i priprema e-mail poruke.

### Akvarijum
- Dodavanje različitih vrsta riba, biljaka i dekoracija.
- Pomjeranje i brisanje elemenata, promjena boje vode.
- Animirano plivanje, mjehurići, hranjenje i raspored riba po zonama.
- Čuvanje stanja u `localStorage` i PNG/PDF izvoz.

## Zajedničke funkcije

- Prekidač svijetlog/tamnog prikaza; izbor se pamti u `localStorage`.
- Zajednička JavaScript datoteka `js/projekat-akcije.js` upravlja temom, e-mail modalom i PNG/PDF izvozom.
- PDF i PNG izvoz koriste biblioteke `html2canvas` i `jsPDF` učitane preko CDN-a na stranicama koje nude izvoz. Potrebna je internet veza za njihovo učitavanje.
- E-mail funkcija koristi `mailto:` i otvara podrazumijevani e-mail program; korisnik zatim potvrđuje i šalje poruku. Datoteka se ne može automatski priložiti kroz `mailto`, pa se izvezeni PNG/PDF dodaje ručno.

## Tehnologije

- HTML5
- CSS3
- JavaScript (bez React, Vue, Angular i Bootstrap okvira)
- `localStorage`, Drag and Drop API, Canvas API i iframe za prikaz aplikacija u zajedničkom okviru
- `html2canvas` i `jsPDF` za izvoz




### Navigacija Student Fun Zone
Sve aplikacije se biraju direktno iz padajućeg menija „Student Fun Zone“ u glavnoj navigaciji. Klik na naziv otvara/zatvara meni. 
Izbor stavke otvara aplikaciju u zajedničkom Student Fun Zone okviru. 
Meni podržava klik/tap, tastaturu i zatvaranje tipkom Escape.
