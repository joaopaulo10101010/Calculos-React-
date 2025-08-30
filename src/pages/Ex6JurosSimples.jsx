import { use, useState } from "react";

export default function Ex6JurosSimples(){
    const [principal, setPrincipal] = useState('')
    const [taxa, setTaxa] = useState('')
    const [tempo, setTempo] = useState('')
    const [valorFinal, setValorFinal] = useState(null)

    const calcular = (e) => {
        e.preventDefault()
        const P = parseFloat(principal) || 0
        const i = (parseFloat(taxa) || 0) / 100
        const t = parseFloat(tempo) || 0
        const V = P * (1 + i * t)
        setValorFinal(V)
    }

    return (
        <div className="card">
            <h2>6) Juros Simples</h2>
            <form onSubmit={calcular}>
                <label>Principal (R$)</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} step="any" min="0"/>   
                <label>Taxa (% por periodo)</label>
                <input type="number" value={taxa} onChange={e => setTaxa(e.target.value)} step="any" min="0"/>
                <label>Tempo (nº de periodos)</label>
                <input type="number" value={tempo} onChange={e => setTempo(e.target.value)} step="any" min="0"/>     
                <button type="submit">Calcular</button>
            </form>
            {valorFinal !== null && (
                <div className="result">Valor futuro: R$ {valorFinal.toFixed(2)}</div>
            )}
        </div>
    )

}