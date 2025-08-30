import { use, useState } from "react";

export default function Ex3Minutos(){
    const [minutos, setMinutos] = useState('')
    const [saida, setSaida] = useState(null)

    const converter = (e) => {
        e.preventDefault()
        const m = Math.max(0, Math.floor(parseFloat(minutos) || 0))
        const h = Math.floor(m / 60)
        const rest = m % 60
        const hm = `${h}:${String(rest).padStart(2,'0')}`
        setSaida({h,rest,hm})
    }

    return (
        <div className="card">
            <h2>3) Minutos -D horas:minutos</h2>
            <form onSubmit={converter}>
                <label>Minutos</label>
                <input type="number" min='0' value={minutos} onChange={e => setMinutos(e.target.value)} />   
                <button type="submit">Converter</button>
            </form>
            {saida && (
                <div className="result">{saida.h} hora(s) e {saida.rest} minutos(s) - <strong>{saida.hm}</strong></div>
            )}
        </div>
    )

}