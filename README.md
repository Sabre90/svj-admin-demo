# SVJ admin, demo

Klikací ukázka webové aplikace pro správu bytového domu. Umí tři typy domu: bytové družstvo, SVJ a obojí.

**Vyzkoušet:** https://sabre90.github.io/svj-admin-demo/

Dům, lidé, firmy, ceny i účetní jsou smyšlení. Demo nic neodesílá, nemá server ani přihlášení a AI nevolá, její výstupy jsou připravené předem. Z nahraných souborů si uloží jen název. Hlasy, lhůty a body nabídek se opravdu počítají. Změny a připomínky zůstávají jen v prohlížeči toho, kdo demo používá.

Vzory smluv a výklad zákonů jsou ukázka, ne právní rada.

## Úpravy

1. Upravte soubory v `src/`.
2. Spusťte `sh build.sh`, vznikne `index.html`.
3. Spusťte `node test.js`, projde hlavní cesty v rozměrech počítače, tabletu i mobilu. Potřebuje Playwright.
4. Po nahrání do větve `main` se web sám aktualizuje.
