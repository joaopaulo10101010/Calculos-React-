import { useState } from "react";

export default function Ex5Desconto(){
    const [preco, setPreco] = useState('')
    const [percentual, setPercentual] = useState('')
    const [finalPrice, setFinalPrice] = useState(null)

    const calcular = (e) => {
        e.preventDefault()
        const p = parseFloat(preco) || 0
        const perc = (parseFloat(percentual) || 0) / 100
        const resultado = p * (1 - perc)
        setFinalPrice(Math.max(0, resultado))
    }

    return (
        <div className="card">
            <h2>5) Preco com Desconto</h2>
            <form onSubmit={calcular}>
                <label>Preco (R$)</label>
                <input type="number" value={preco} onChange={e => setPreco(e.target.value)} step="any" min="0"/>   
                <label>Desconto (%)</label>
                <input type="number" value={percentual} onChange={e => setPercentual(e.target.value)} step="any" min="0"/>
                <button type="submit">Calcular</button>
            </form>
            {finalPrice !== null && (
                <div className="result">Preco final: R$ {finalPrice.toFixed(2)}</div>
            )}
        </div>
    )
}