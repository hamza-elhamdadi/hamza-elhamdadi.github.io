
import { NavLink } from 'react-router-dom';

import './App.css';

export default function Header() {
    return (
        <header>
            <nav>
                <NavLink to='/'>
                    <img src='HAMZAELHAMDADI.png' />
                </NavLink>
                <ul>
                    <li><NavLink to='/'>About Me</NavLink></li>
                    <li><NavLink to='/publications'>Publications</NavLink></li>
                    <li><NavLink to='/cv'>CV</NavLink></li>
                </ul>
            </nav>
        </header>
    )
}