import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route, NavLink, Link, useNavigate} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './style.css';
import {api} from './api';

const fields = [
    ['neve', 'A bolygó neve'],
    ['tomeg', 'Tömege'],
    ['egyenlitori_sugar', 'Egyenlítői sugara'],
    ['holdak_szama', 'Holdak száma'],
    ['nap_tavolsag', 'Távolsága a Naptól'],
    ['fold_tavolsag', 'Távolsága a Földtől']
];

const paths = ['/', '/bolygok', '/hozzaadas', '/bolygotorles'];
const names = ['Kezdőoldal', 'A naprendszer bolygói', 'Új égitest felvétele', 'Égitest törlése'];

function useData(path) {
    const [data, setData] = useState([]);
    useEffect(() => {api(path).then(setData).catch(e => alert(e.message))}, [path]);
    return data;
}

function Home() {
    return <section className="start p-4">
        <h1>{names[1]}</h1>
        <p>Ismerd meg a Naprendszer égitestjeit!</p>
        {[3, 2].map(i => <Link key={i} className="btn btn-secondary m-2" to={paths[i]}>{names[i]}</Link>)}
    </section>;
}

function Planets() {
    const data = useData('/bolygok');
    return <>
        <h1>Égitestek listája</h1>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3">
            {data.map(b => <div className="col" key={b.bolygo_id}>
                <div className="card h-100">
                    <h5 className="card-header">{b.neve} – {b.tipus_neve}</h5>
                    <div className="card-body">
                        {fields.slice(1).map(([k,l]) => <p key={k}>{l}: {b[k]}</p>)}
                        <p>{b.leiras}</p>
                        <img className="img-fluid planet" alt={b.neve}
                            src={b.kep_url || `/img/${b.bolygo_id}.svg`}
                            onError={e => {if (!e.target.src.endsWith('/img/default.svg')) e.target.src='/img/default.svg'}}/>
                    </div>
                    <button className="btn btn-outline-secondary" onClick={() =>
                        alert(b.fold_tavolsag < 1 ? 'Kevesebb mint 1 nap' : b.fold_tavolsag + ' nap')}>
                        Az odautazáshoz szükséges idő
                    </button>
                </div>
            </div>)}
        </div>
    </>;
}

function Form({del = false}) {
    const types = useData(del ? null : '/tipusok');
    const nav = useNavigate();

    async function submit(e) {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.target));
        try {
            if (del) await api('/torles?id=' + d.id, 'DELETE');
            else await api('/ujbolygo', 'POST', d);
            nav('/bolygok');
        } catch(e) {alert(e.message)}
    }

    return <section className="form-wrap">
        <h1>{names[del ? 3 : 2]}</h1>
        <form onSubmit={submit}>
            {!del && <select required name="tipus_id" className="form-select mb-3">
                <option value="">Válassz típust</option>
                {types.map(t => <option key={t.tipus_id} value={t.tipus_id}>{t.tipus_neve}</option>)}
            </select>}

            {(del ? [['id','Az égitest ID']] : [...fields,['leiras','Leírás'],['kep_url','Fénykép linkje']]).map(([k,l]) =>
                <label key={k} className="d-block mb-3">{l}
                    <input name={k} className="form-control" required={k !== 'kep_url'}
                        type={k === 'kep_url' ? 'url' : ['neve','leiras'].includes(k) ? 'text' : 'number'}
                        min={del ? 1 : 0} step={del || k === 'holdak_szama' ? 1 : 'any'}/>
                </label>
            )}
            <button className="btn btn-secondary">{del ? 'Törlés' : 'Feltöltés'}</button>
        </form>
    </section>;
}

function App() {
    return <BrowserRouter>
        <main className="container py-3">
            <nav className="nav justify-content-center">
                {paths.map((p,i) => <NavLink end key={p} className="nav-link" to={p}>{names[i]}</NavLink>)}
            </nav>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/bolygok" element={<Planets/>}/>
                <Route path="/hozzaadas" element={<Form key="add"/>}/>
                <Route path="/bolygotorles" element={<Form key="del" del/>}/>
            </Routes>
        </main>
    </BrowserRouter>;
}

createRoot(document.getElementById('root')).render(<App/>);

//ai segitseg a routnál és a formnál a key prop miatt van, hogy újra renderelje a formot, ha váltunk a hozzáadás és törlés között.