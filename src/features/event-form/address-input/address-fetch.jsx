import { useEffect, useState } from "react";
import inputStyles from "../event-info/event-info.module.css";
import styles from "./address-input.module.css";

const PUB_KEY = import.meta.env.VITE_API_DWA;

function AddressFetch({ onSelect, address }) {
    const [q, setQ] = useState(address ?? "");
    const [results, setResults] = useState([]);
    const [selected, setSelected] = useState(address ?? "");
    const [open, setOpen] = useState(false);
    
    useEffect(() => {
        if (q.trim().length < 2 || q === selected) return;
        
        const timer = setTimeout(async () => {
            const url = new URL("https://api.danskadresseapi.dk/dawa/autocomplete");
            url.searchParams.set("q", q);
            url.searchParams.set("per_side", "6");
            url.searchParams.set("type", "adresse");
            url.searchParams.set("startfra", "adresse");

            await fetch(url, { headers: { Authorization: `Bearer ${PUB_KEY}` } })
                .then((res) => {
                    if (!res.ok) throw new Error(`Error ${res.status}`);
                    return res.status === 204 ? [] : res.json();
                })
                .then((data) => setResults(data ?? []))
                .catch((error) => console.log(error.message));
        }, 200);

        return () => clearTimeout(timer);
    }, [q, selected]);

    function choose(results) {
        onSelect(results);
        setSelected(results.tekst);
        setQ(results.tekst);
        setResults([]);
        setOpen(false);
    }

    return (
        <div className={styles.wrapper} onBlur={(e) => {if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);}}>
        <input
            className={inputStyles.input}
            value={q}
                onChange={(e) => {
                    const value = e.target.value;
                    setQ(value);
                    setOpen(true);
                    if (value.trim().length < 2) setResults([]); 
                }}
                onFocus={() => setOpen(true)} 
            placeholder="Search address"
            autoComplete="off"
        />
            
        {open && results.length > 0 && (
            <ul className={styles.list}>
                {results.map((result) => (
                    <li key={result.data.id ?? result.data.href ?? result.tekst}>
                        <button type="button" className={styles.option} onClick={() => choose(result)}>
                            <span className={styles.street}>
                                {result.data.vejnavn} {result.data.husnr}
                            </span>
                            <span className={styles.city}>
                                {result.data.postnr} {result.data.postnrnavn}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
        )}
    </div>
    );
}

export default AddressFetch;