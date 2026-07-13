import s from './CartIcon.module.css'
import cart from '../../assets/cart.svg'
import {StorageGood} from "../../type/typeStorageGoods";
import {useStore} from "../../hooks/useStore";

type PropsType = {
    onclick: () => void
}

export const CartIcon = ( {onclick}: PropsType) => {
    const {goods} = useStore()
    return (
        <div className={s.cart} onClick={event => onclick()}>
            <img className={s.cart__image} src={cart} alt="Cart Icon"/>
            <div className={s.cart__count}>
                {goods.length
                    ? goods.reduce(
                        (acc: number, currentValue: StorageGood) => acc + currentValue.count, 0
                    )
                    : 0
                }
            </div>
        </div>
    )
}