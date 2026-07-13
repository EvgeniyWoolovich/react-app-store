import React from "react";
import s from './Cart.module.css'
import {StorageGood} from "../../type/typeStorageGoods";
import {ButtonsChangeInCart} from "../Button/ButtonsChangeInCart";
import {useStore} from "../../hooks/useStore";

export const Cart = () => {
    const {goods, isOpenCart} = useStore()
    const subtotalPrice: number = goods.reduce((acc, currentValue) => acc + (Number(currentValue.price) * currentValue.count), 0)
    const tax: number = Number(((subtotalPrice / 100) * 8.875).toFixed(2))
    const date: string = new Date().toDateString()
    const time: string = new Date().toLocaleTimeString()

    return (
        <div className={isOpenCart ? s.cart_open : s.cart}>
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
                    <p className={s.cart__date}>Date:
                        {date}
                    </p>
                    <p className={s.cart__time}>Time:
                        {time}
                    </p>
                </div>
                <div className={s.row}>
                    ===================================
                </div>
                <ul className={s.cart__list}>
                    {goods.map((good: StorageGood) => {
                        return <li className={s.cart__listItem} key={good.id}>
                            <div className={s.cart__nameWrapper}>
                                <ButtonsChangeInCart good={good}/>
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
                        <span>
                            ${subtotalPrice}
                        </span>
                    </p>
                    <p className={s.cart__tax}>
                        Tax (8.875%):
                        <span>
                            ${tax}
                        </span>
                    </p>
                </div>
                <div className={s.row}>
                    -----------------------------------------------
                </div>
                <p className={s.cart__total}>
                    Total:
                    <span>
                        ${(subtotalPrice + tax).toFixed(2)}
                    </span>
                </p>
                <div className={s.row}>
                    ===================================
                </div>
                <button className={s.cart__buy}>Buy</button>
            </div>
        </div>
    )
}