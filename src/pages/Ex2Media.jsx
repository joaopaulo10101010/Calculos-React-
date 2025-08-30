import { useState } from "react";

export default function Ex2Media(){

    const [n1, setN1] = useState('')
    const [n2, setN2] = useState('')
    const [n3, setN3] = useState('')
    const [media, setMedia] = useState(null)


    const calcular = (e) => {
        e.preventDefault()
        const a = parseFloat(n1) || 0
        const b = parseFloat(n2) || 0
        const c = parseFloat(n3) || 0
        setMedia((a+b+c) / 3)
    }

    return (
        <div className="card">
            <h2>2) Media aritmetica de tres numeros</h2>
            <form onSubmit={calcular}>
                <label>Primeiro Numero</label>
                <input type="number" value={n1} onChange={e => setN1(e.target.value)} step="any"/>   
                <label>Segundo Numero</label>
                <input type="number" value={n2} onChange={e => setN2(e.target.value)} step="any"/>
                <label>Terceiro Numero</label>
                <input type="number" value={n3} onChange={e => setN3(e.target.value)} step="any"/>     
                <button type="submit">Calcular</button>
            </form>
            {media !== null && (
                <div className="result">Media: {media.toFixed(2)}</div>
            )}
        </div>
    )
}