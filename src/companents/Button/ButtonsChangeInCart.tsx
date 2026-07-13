import React from "react";
import s from "./Button.module.css";
import {StorageGood} from "../../type/typeStorageGoods";
import {useStore} from "../../hooks/useStore";

type PropsType = {
    good: StorageGood
}

export const ButtonsChangeInCart = ({good}: PropsType) => {
    const {
        incrementGoodInStorage,
        decrementGoodInStorage,
        deleteGoodInStorage
    } = useStore()
    const handleIncrement = (): void => {
        incrementGoodInStorage(good.id)
    }

    const handleDecrement = (): void => {
        if (good.count < 2) {
            deleteGoodInStorage(good.id)
        } else {
            decrementGoodInStorage(good.id)
        }
    }

    return (
        <div className={s.card__buttonWrapper}>
            <button
                className={s.card__toggle}
                onClick={() => handleIncrement()}
            >
                +
            </button>
            <div className={s.card__count}>{good.count}</div>
            <button
                className={s.card__toggle}
                onClick={() => handleDecrement()}
            >
                -
            </button>
        </div>
    )
}