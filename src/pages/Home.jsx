import { Link } from "react-router-dom";

export default function Home(){
    return (
        <div className="card">
            <h1>Exercicios de Calculo - React + Vite</h1>
            <p>Escolha um exercicio no menu acima ou pelos links abaixo. Cada pagina tem um pequeno formulario</p>
        
            <ul>
                <li><Link to="/ex1"><strong>1)</strong>Soma de dois numeros</Link></li>
                <li><Link to="/ex2"><strong>2)</strong>Media aritimetica de tres numeros</Link></li>
                <li><Link to="/ex3"><strong>3)</strong>Minutos -D horas:minutos</Link></li>
                <li><Link to="/ex4"><strong>4)</strong>km/h -D m/s</Link></li>
                <li><Link to="/ex5"><strong>5)</strong>Preco com desconto</Link></li>
                <li><Link to="/ex6"><strong>6)</strong>Juros Simples(valor futuro)</Link></li>
            </ul>
        </div>
    )
}