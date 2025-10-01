import { JSX } from "react";
import { Link, Route, Routes } from "react-router-dom"
import "./nav-bar.scss"

export interface NavButton {
    label: string;
    path: string;
    component: JSX.Element | null
}

interface NavBarProps {
    navButtons: NavButton[]
}

export function NavBar({navButtons}: NavBarProps) {
    return(
        <div>
            <div className="nav-bar-container">
                <nav className="nav-bar">
                    {navButtons.map((button: NavButton) => {
                        return(<Link to={button.path} className="nav-button" key={button.label}>{button.label}</Link>)
                    })}
                </nav>
            </div>
            <Routes>
                {navButtons.map((button: NavButton) => {
                    return(<Route path={button.path} element={button.component}></Route>)
                })}
            </Routes>
        </div>
    )
}