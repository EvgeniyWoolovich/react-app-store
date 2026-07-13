import s from './Card.module.css'
import React from "react";
import {ItemInfo} from "../../type/type";
import {StorageGood} from "../../type/typeStorageGoods";
import {backgroundCreate} from "../../utils/backgroundCreate";
import {ButtonAddToCard} from "../Button/ButtonAddToCard";
import {ButtonsChangeInCart} from "../Button/ButtonsChangeInCart";
import {useStore} from "../../hooks/useStore";

type PropsType = {
    dataCard: ItemInfo,
}

export const Card = ({dataCard}: PropsType) => {
    const {goods} = useStore()
    const item = goods.find((item: StorageGood): boolean => item.id === dataCard.id)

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
                        />
                        : <ButtonAddToCard
                            card={dataCard}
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