import React from "react";
import s from "./Button.module.css";
import {addGoodInStorage} from "../../utils/storageUtils";
import {ItemInfo, ToastInfo} from "../../type/type";
import {StorageGood} from "../../type/typeStorageGoods";
import {addToast} from "../../utils/toastUtils";

type PropsType = {
    card: ItemInfo,
    setGoodsDispatcher: React.Dispatch<React.SetStateAction<StorageGood[]>>,
    setToastDispatcher: React.Dispatch<React.SetStateAction<ToastInfo[]>>,
    toasts: ToastInfo[],
}

export const ButtonAddToCard = ({card, setGoodsDispatcher, setToastDispatcher, toasts} : PropsType) => {
    const handleClick = (card: ItemInfo): void => {
        setToastDispatcher(addToast(toasts, card.name))
        setGoodsDispatcher(addGoodInStorage(card))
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