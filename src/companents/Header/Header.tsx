import React from "react";
import s from './Header.module.css'
import logo from '../../assets/site_logo.svg'
import {CartIcon} from "../CartIcon/CartIcon";
import {useStore} from "../../hooks/useStore";

export const Header = () => {
    const {setStatusCart} = useStore()

    return (
        <header className={s.header}>
            <div className={s.wrapper}>
                <img className={s.header__logo} src={logo} alt="Site Logo"/>
                <CartIcon onclick={() => setStatusCart()} />
                <nav className={s.header__nav}>
                    <ul className={s.header__menu}>
                        <li className={s.header__listItem}>
                            <a className={s.header__link} href="">FAQs</a>
                        </li>
                        <li className={s.header__listItem}>
                            <a className={s.header__link} href="">Contact Us</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}