import React from "react";
import s from "./Button.module.css";
import {StorageGood} from "../../type/typeStorageGoods";
import {decrementGoodInStorage, incrementGoodInStorage} from "../../utils/storageUtils";

type PropsType = {
    good: StorageGood
    setGoodsDispatcher: React.Dispatch<React.SetStateAction<StorageGood[]>>,
}

export const ButtonsChangeInCart = ({setGoodsDispatcher, good}: PropsType) => {
    const handleIncrement = (): void => {
        setGoodsDispatcher(incrementGoodInStorage(good.id))
    }

    const handleDecrement = (): void => {
        setGoodsDispatcher(decrementGoodInStorage(good.id))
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