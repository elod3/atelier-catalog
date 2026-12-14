https://elod3.github.io/atelier-catalog/

# Atelier — varianta „catalog”

Site de prezentare pentru un atelier de tâmplărie (mobilă la comandă, bucătării, amenajări
complete). Prima din două direcții de design făcute pe același conținut; cealaltă e
[atelier-noir](https://github.com/elod3/atelier-noir).

**Direcția:** catalog de atelier pe hârtie. Fundal crem, serif de display (Fraunces), index
numerotat 01–06, fiecare lucrare cu fișa ei de material (esență, finisaj, feronerie,
dimensiuni, durată), tabel de esențe cu felul în care îmbătrânește fiecare lemn, cotă desenată
pe fotografia din deschidere și o ștampilă de control care se apasă pe pagină la final.
Fără carduri rotunjite, fără iconuri, fără gradiente.

Română și engleză, din bara de sus (se ține minte alegerea). Fără framework, fără build:
HTML, CSS și 40 de linii de JS.

## Ce se înlocuiește înainte de lansare

Totul e în `index.html`, scris o dată:

| Ce | Unde |
|---|---|
| Numele atelierului (acum „Ciuciko”) | `<title>`, `.mark`, ștampila, footer |
| Telefon, e-mail, adresă, program | secțiunea `#contact` |
| Cele 6 lucrări (titlu, loc, an, fișa tehnică) | `<article class="work">` |
| Datele din cartuș (hală, umiditate, rază de montaj) | `.cartouche` |
| Fotografiile | `img/` — vezi mai jos |

**Fotografiile de acum sunt stock, puse ca să se vadă forma paginii.** Se înlocuiesc cu
pozele atelierului, la aceleași nume și proporții:

```
open-640/1100.webp   deschidere, portret 5:7
w01…w06-640/1100.webp  câte o poză per lucrare, portret 5:7
shop-900/1600.webp   atelierul, 16:9
m1…m6.webp           eșantioane de lemn, 560×374
og.jpg               1200×630, pentru link-uri în WhatsApp/Facebook
```

Rețeta de conversie (din skill-ul `media-web`):

```bash
magick poza.jpg -auto-orient -resize '1100x>' -strip -quality 80 -define webp:method=6 img/w01-1100.webp
```

Până la înlocuire, footerul spune pe față că e machetă. Linia aceea se scoate odată cu
datele reale.

## Credite

- Fonturi găzduite local: Fraunces, Archivo, Martian Mono (SIL Open Font License), cu
  subsetul latin-ext pentru diacritice.
- Eșantioanele de lemn: [ambientCG](https://ambientcg.com), CC0.
- Fotografii: [Pexels](https://www.pexels.com), licență Pexels, temporare.
