import s from './CartIcon.module.css'
import cart from '../../assets/cart.svg'
import {StorageGood} from "../../type/typeStorageGoods";

type PropsType = {
    goods: StorageGood[]
    onclick: () => void
}

export const CartIcon = ({goods, onclick}: PropsType) => {
    return (
        <div className={s.cart} onClick={event => onclick()}>
            <img className={s.cart__image} src={cart} alt="Cart Icon"/>
            <div className={s.cart__count}>
                {goods
                    ? goods.reduce(
                        (acc: number, currentValue: StorageGood) => acc + currentValue.count, 0
                    )
                    : 0
                }
            </div>
        </div>
    )
}