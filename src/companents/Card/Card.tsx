import s from './Card.module.css'
import React, {useState} from "react";
import {ItemInfo, ToastInfo} from "../../type/type";
import {StorageGood} from "../../type/typeStorageGoods";
import {backgroundCreate} from "../../utils/backgroundCreate";
import {ButtonAddToCard} from "../Button/ButtonAddToCard";
import {ButtonsChangeInCart} from "../Button/ButtonsChangeInCart";

type PropsType = {
    dataCard: ItemInfo,
    setGoodsDispatcher: React.Dispatch<React.SetStateAction<StorageGood[]>>,
    setToastDispatcher: React.Dispatch<React.SetStateAction<ToastInfo[]>>,
    toasts: ToastInfo[],
    item?: StorageGood,
}

export const Card = ({dataCard, setGoodsDispatcher, setToastDispatcher, toasts, item}: PropsType) => {
    return (
        <div className={s.card}>
            <img
                className={s.card__image}
                src={dataCard.image.icon}
                alt={dataCard.name}
                loading="lazy"
                style={{background: backgroundCreate(dataCard.colors)}}
            />
            <div className={s.card__description}>
                <p className={s.card__title}>{dataCard.name}</p>
                <p className={s.card__text}>{dataCard.description}</p>
            </div>
            <div className={s.card__price}>
                {
                    !!item
                        ? <ButtonsChangeInCart
                            good={item}
                            setGoodsDispatcher={setGoodsDispatcher}
                        />
                        : <ButtonAddToCard
                            card={dataCard}
                            setGoodsDispatcher={setGoodsDispatcher}
                            setToastDispatcher={setToastDispatcher}
                            toasts={toasts}
                        />
                }
                <div className={s.card__count}>
                    {dataCard.price.finalPrice < dataCard.price.regularPrice &&
                        <del className={s.card__del}>
                            <div className={s.card__count}>{dataCard.price.regularPrice} $</div>
                        </del>
                    }
                    {dataCard.price.finalPrice} $
                </div>
            </div>
        </div>
    )
}