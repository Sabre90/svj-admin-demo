#!/bin/sh
# Spojí src/ do jednoho souboru index.html, který zveřejňuje GitHub Pages.
cd "$(dirname "$0")" && { cat src/head.html; echo '<script>{'; cat src/data.js src/logic.js src/view.js src/druzstvo.js src/app.js; echo '}</script></body></html>'; } > index.html
