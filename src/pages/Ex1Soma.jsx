import { useState } from "react";

export default function Ex1Soma(){
    const [a, setA] = useState('')
    const [b, setB] = useState('')
    const [resultado, setResultado] = useState(null)


    const somar = (e) => {
        e.preventDefault()
        const n1 = parseFloat(a) || 0
        const n2 = parseFloat(b) || 0
        setResultado(n1 + n2)
    }

    return (

        <div className="card">
            <h2>1) Soma de dois numeros</h2>
            <form onSubmit={somar}>
                <label>Primeiro Numero</label>
                <input type="number" value={a} onChange={e => setA(e.target.value)} step="any"/>        
                <label>Segundo Numero</label>
                <input type="number" value={b} onChange={e => setB(e.target.value)} step="any"/>       
                <button type="submit">Calcular</button>
            </form>
            {resultado !== null && (
                <div className="result">Resultado: {resultado}</div>
            )}
        </div>
    )
}