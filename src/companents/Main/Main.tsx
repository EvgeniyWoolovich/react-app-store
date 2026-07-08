import s from './Main.module.css'
import React, {useEffect, useState} from "react";
import {getDataCard} from "../../utils/utilsApi";
import {Card} from "../Card/Card";
import {Skeleton} from "../Skeleton/Skeleton";
import {Toasts} from "../Toasts/Toasts";
import {ItemInfo, ToastInfo} from "../../type/type";
import {StorageGood} from "../../type/typeStorageGoods";

type PropsType = {
    goods: StorageGood[]
    setGoodsDispatcher: React.Dispatch<React.SetStateAction<StorageGood[]>>,
}

export const Main = ({setGoodsDispatcher, goods}: PropsType) => {
    const [loading, setLoading] = useState<boolean>(true)
    const [data, setData] = useState<ItemInfo[]>([])
    const [loadData, setLoadData] = useState<ItemInfo[]>([])
    const [countCardLoading, setCountCardLoading] = useState<number>(Math.floor((window.innerWidth - 136) / 343) || 1)
    const [toasts, setToasts] = useState<ToastInfo[]>([])

    useEffect((): void => {
        const fetchData = async (): Promise<void> => {
            try {
                const getData: ItemInfo[] = await getDataCard()
                setLoading(true)
                setLoadData(getData)
                setData(getData.slice(0, countCardLoading * 2))
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, []);

    useEffect(() => {
        const handleResize = () => {
            setCountCardLoading(Math.floor((window.innerWidth - 136) / 343) || 1)
        }

        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize);
        };

    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 360
            if (!isBottom) return;

            setData(prevState => {
                const next = loadData.slice(prevState.length, prevState.length + (countCardLoading * 2));
                if (next.length === 0) {
                    return prevState;
                }
                return [...prevState, ...next];
            });
        }

        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [loadData])

    return (
        <div className={s.wrapper}>
            {loading
                ? <Skeleton/>
                : data.map((card: ItemInfo) => {
                    return (
                        <Card
                            dataCard={card}
                            setGoodsDispatcher={setGoodsDispatcher}
                            setToastDispatcher={setToasts}
                            toasts={toasts}
                            item={goods.find((item: StorageGood): boolean => item.id === card.id)}
                            key={card.id}
                        />
                    )
                })
            }
            <Toasts
                toasts={toasts}
                setToastDispatcher={setToasts}
            />
        </div>
    )
}