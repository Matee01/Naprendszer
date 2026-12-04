const db = require('./db');

const fail = (res) => res.status(500).json({
    error: 'Adatbázis hiba történt.'
});

exports.list = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT b.*, t.tipus_neve FROM bolygok b JOIN bolygo_tipusok t USING(tipus_id) ORDER BY bolygo_id'
        );

        res.json(rows);
    } catch (e) {
        fail(res);
    }
};

exports.types = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM bolygo_tipusok'
        );

        res.json(rows);
    } catch (e) {
        fail(res);
    }
};

exports.remove = async (req, res) => {
    try {
        const id = req.query.id ?? req.body?.id ?? req.body?.bolygo_id;

        const [r] = await db.execute(
            'DELETE FROM bolygok WHERE bolygo_id=?',
            [id ?? null]
        );

        if (!r.affectedRows) {
            return res.status(404).json({
                message: 'Nincs ilyen bolygó az adatbázisban.'
            });
        }

        res.json({
            message: 'Sikeres törlés!'
        });
    } catch (e) {
        fail(res);
    }
};

exports.create = async (req, res) => {
    const b = req.body || {};

    const fields = [
        'neve',
        'tipus_id',
        'tomeg',
        'egyenlitori_sugar',
        'holdak_szama',
        'nap_tavolsag',
        'fold_tavolsag',
        'leiras'
    ];

    for (const f of fields) {
        if (
            b[f] === undefined ||
            b[f] === null ||
            String(b[f]).trim() === ''
        ) {
            return res.status(400).json({
                error: f === 'neve'
                    ? 'A név megadása kötelező!'
                    : `${f} megadása kötelező!`
            });
        }
    }

    for (const f of fields.slice(1, 7)) {
        if (!Number.isFinite(Number(b[f])) || Number(b[f]) < 0) {
            return res.status(400).json({
                error: `Érvénytelen érték: ${f}`
            });
        }
    }

    try {
        const cols = [...fields, 'kep_url'];
        const vals = [...fields.map(f => b[f]), b.kep_url || null];

        if (b.bolygo_id != null) {
            cols.unshift('bolygo_id');
            vals.unshift(b.bolygo_id);
        }

        const [r] = await db.execute(
            `INSERT INTO bolygok (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`,
            vals
        );

        res.status(201).json({
            message: 'Sikeres beszúrás!',
            insertId: r.insertId
        });
    } catch (e) {
        fail(res);
    }
};