import { useState } from "react";

export default function Ex4Velocidade(){
    const [kmh, setKmh] = useState('')
    const [ms, setMs] = useState(null)
    const converter = (e) => {
        e.preventDefault()
        const v = parseFloat(kmh) || 0
        setMs(v / 3.6)
    }

    return (
        <div>
            <h2>4) Km/h -D m/s</h2>
            <form onSubmit={converter}>
                <label>Velocidade (km/h)</label>
                <input type="number" value={kmh} onChange={e => setKmh(e.target.value)} step="any"/>   
                <button type="submit">Calcular</button>
            </form>

            {ms !== null && (
                <div className="result">Velocidade: {ms.toFixed(2)} m/s</div>
            )}
        </div>
    )



}