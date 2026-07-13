import React from "react";
import s from "./Button.module.css";
import {ItemInfo, ToastInfo} from "../../type/type";
import {useStore} from "../../hooks/useStore";

type PropsType = {
    card: ItemInfo,
}

export const ButtonAddToCard = ({card} : PropsType) => {
    const {addGoodInStorage, setToast} = useStore()

    const handleClick = (card: ItemInfo): void => {
        setToast(card.name)
        addGoodInStorage(card)
    }

    return (
        <button
            className={s.card__button}
            onClick={
                (event: React.MouseEvent<HTMLButtonElement>): void => {
                    handleClick(card)
                }
            }
        >
            Buy
        </button>
    )
}