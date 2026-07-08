import s from './Cart.module.css'
import {StorageGood} from "../../type/typeStorageGoods";
import React from "react";
import {ButtonsChangeInCart} from "../Button/ButtonsChangeInCart";

type PropType = {
    goods: StorageGood[],
    isOpen: boolean,
    setGoodsDispatcher: React.Dispatch<React.SetStateAction<StorageGood[]>>,
}

export const Cart = ({goods, isOpen, setGoodsDispatcher}: PropType) => {
    const subtotalPrice = goods.reduce((acc, currentValue) => acc + (Number(currentValue.price) * currentValue.count), 0)
    const tax = Number(((subtotalPrice / 100) * 8.875).toFixed(2))
    const date = new Date().toDateString()
    const time = new Date().toLocaleTimeString()

    return (
        <div className={isOpen ? s.cart_open : s.cart}>
            <div className={s.cart__menu}>
                <div className={s.row}>
                    ===================================
                </div>
                <div className={s.cart__titleWrapper}>
                    <p className={s.cart__title}>Cart:</p>
                    <p className={s.cart__subtitle}>Fortnite Store</p>
                </div>
                <div className={s.row}>
                    ===================================
                </div>
                <div className={s.cart__dateWrapper}>
                    <p className={s.cart__date}>Date: {date}</p>
                    <p className={s.cart__time}>Time: {time}</p>
                </div>
                <div className={s.row}>
                    ===================================
                </div>
                <ul className={s.cart__list}>
                    {goods.map((good: StorageGood) => {
                        return <li className={s.cart__listItem} key={good.id}>
                            <div className={s.cart__nameWrapper}>
                                <ButtonsChangeInCart good={good} setGoodsDispatcher={setGoodsDispatcher}/>
                                <div className={s.cart__name}>
                                    {good.name}
                                </div>
                            </div>
                            <div className={s.cart__price}>
                                ${Number(good.price) * good.count}
                            </div>
                        </li>
                    })}
                </ul>
                <div className={s.row}>
                    -----------------------------------------------
                </div>
                <div>
                    <p className={s.cart__subtotal}>
                        Subtotal:
                        <span>${subtotalPrice}</span>
                    </p>
                    <p className={s.cart__tax}>
                        Tax (8.875%):
                        <span>${tax}</span>
                    </p>
                </div>
                <div className={s.row}>
                    -----------------------------------------------
                </div>
                <p className={s.cart__total}>
                    Total:
                    <span>${(subtotalPrice + tax).toFixed(2)}</span>
                </p>
                <div className={s.row}>
                    ===================================
                </div>
                <button className={s.cart__buy}>Buy</button>
            </div>
        </div>
    )
}