import { NavLink } from 'react-router-dom'

export default function Nav() {
    return (
    <nav>
        <div className="nav-inner">
            <NavLink to="/">🏠 Início</NavLink>
            <NavLink to="/ex1">1) Soma</NavLink>
            <NavLink to="/ex2">2) Média</NavLink>
            <NavLink to="/ex3">3) Min → h:m</NavLink>
            <NavLink to="/ex4">4) km/h → m/s</NavLink>
            <NavLink to="/ex5">5) Desconto</NavLink>
            <NavLink to="/ex6">6) Juros simples</NavLink>
        </div>
    </nav>
    )
}
