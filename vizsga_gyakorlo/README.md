# Vizsga gyakorló – Naprendszer

## Indítás
1. Telepíts Node.js-t és MySQL-t (például XAMPP).
2. Indítsd el a MySQL szervert, majd importáld a `naprendszer/backend/naprendszer.sql` fájlt phpMyAdminban.
3. Nyiss terminált a backend mappában: `npm install`, majd `npm start`. Az alapértelmezett MySQL felhasználó root, üres jelszóval. Eltérő beállítás esetén másold a `.env.example` fájlt `.env` néven és szerkeszd.
4. Másik terminálban a frontend mappában: `npm install`, majd `npm run dev`. Nyisd meg a terminálban jelzett címet.
5. A Postman alkalmazásba importáld a backend/Backend_teszt.postman_collection.json fájlt és futtasd sorrendben a négy kérést.

## Megjegyzések
Az eredeti SQL, HTML és képállományok nem álltak rendelkezésre; saját mintaadatok és sematikus SVG bolygóképek készültek. A kép URL tárolására a séma kep_url mezővel bővült. A PDF eltérő végpontnevei közül a szövegben szereplő /api/tipusok került használatra. Az utazási idő a feladat saját, nem fizikai számítási szabályát követi (1 AU = 1 nap). Az adatok gyakorló adatok, nem aktuális csillagászati katalógus. 
