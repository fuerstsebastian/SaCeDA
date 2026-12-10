# Fonts – Archivo und Space Mono

**Stand:** 21. November 2026  
**Ablage:** `varianten/_shared/fonts/`

## Archivo

- **Quelle:** `@fontsource-variable/archivo@5.3.0`, ursprünglich Google Fonts / Archivo Project Authors.
- **Lizenz:** SIL Open Font License 1.1 (`OFL-Archivo.txt`).
- **Achsen:** `wght 100–900`, `wdth 62–125`.
- **Dateien:**
  - `archivo-latin-standard-normal.woff2` (90 KB)
  - `archivo-latin-ext-standard-normal.woff2` (86 KB)
- **Einsatz:** Display mit `font-stretch: 87.5%` und Weight 600/700; Lauftext mit normaler Breite und Weight 400/500.

## Space Mono

- **Quelle:** `@fontsource/space-mono@5.3.0`, ursprünglich Google Fonts.
- **Lizenz:** SIL Open Font License 1.1 (`OFL-Space-Mono.txt`).
- **Dateien:**
  - `space-mono-latin-700-normal.woff2` (16 KB)
  - `space-mono-latin-ext-700-normal.woff2` (16 KB)
- **Einsatz:** Labels, Metadaten, Nummern, Daten; uppercase mit `letter-spacing: 0.08em`.

## Einbindung

```css
@font-face {
  font-family: "Archivo";
  src: url("fonts/archivo-latin-standard-normal.woff2") format("woff2-variations");
  font-weight: 100 900;
  font-stretch: 62% 125%;
  font-display: swap;
  unicode-range: U+0000-00FF, /* … latin */;
}

@font-face {
  font-family: "Archivo";
  src: url("fonts/archivo-latin-ext-standard-normal.woff2") format("woff2-variations");
  font-weight: 100 900;
  font-stretch: 62% 125%;
  font-display: swap;
  unicode-range: U+0100-02BA, /* … latin-ext */;
}

@font-face {
  font-family: "Space Mono";
  src: url("fonts/space-mono-latin-700-normal.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
  unicode-range: U+0000-00FF, /* … latin */;
}
```

**Hinweis:** Die vollständigen `unicode-range`-Werte stehen in `varianten/typografie-preview.html` und werden bei der Umsetzung in die Varianten-CSS übernommen.

## Warum diese Schriften?

- **Archivo** ist eine Grotesk-Superfamily mit Breitenachse. SemiCondensed für Display, normale Breite für Lauftext – das ist eine coherente, geometrische Typografie, die zum Logo passt.
- **Space Mono** ist bereits in der Logo-Präsentation als Label-Schrift genannt und bleibt unverändert.
- **Kein Inter, kein Acumin:** Inter wird als AI-Slop-Risiko abgelehnt; für Acumin liegt keine Web-Lizenz vor. Archivo ist die freigegebene Alternative.

## Download-Transparenz

Die Dateien wurden aus den npm-Paketen `@fontsource-variable/archivo@5.3.0` und `@fontsource/space-mono@5.3.0` extrahiert. Quellen:

- https://www.npmjs.com/package/@fontsource-variable/archivo
- https://www.npmjs.com/package/@fontsource/space-mono
- Ursprung: https://github.com/google/fonts

Lokale Ablage: `C:\opencode\projects\SaCeDA\varianten\_shared\fonts\`. Die Pakete selbst liegen nur temporär unter `C:\Users\fuers\AppData\Local\Temp\opencode\fontpackages\`.
