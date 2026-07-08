import s from './Header.module.css'
import logo from '../../assets/site_logo.svg'
import {CartIcon} from "../CartIcon/CartIcon";
import {StorageGood} from "../../type/typeStorageGoods";
import React, {SetStateAction} from "react";

type PropType = {
    goods: StorageGood[],
    setIsOpenCartDispatcher: React.Dispatch<SetStateAction<boolean>>
}

export const Header = ({goods, setIsOpenCartDispatcher}: PropType) => {
    const handelToggle = () => {
        setIsOpenCartDispatcher(prevState => !prevState)
    }

    return (
        <header className={s.header}>
            <div className={s.wrapper}>
                <img className={s.header__logo} src={logo} alt="Site Logo"/>
                <CartIcon goods={goods} onclick={handelToggle} />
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