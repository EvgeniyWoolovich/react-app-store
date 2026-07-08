import s from './Toast.module.css'
import React, {useEffect, useState} from "react";
import {ToastInfo, ToastStatus} from "../../type/type";
import cart from "../../assets/cart.svg";

type PropsType = {
    toast: ToastInfo,
    setToastDispatcher: React.Dispatch<React.SetStateAction<ToastInfo[]>>,
}

export const Toast = ({setToastDispatcher, toast}: PropsType) => {
    const [isEnableToast, setIsEnableToast] = useState<boolean>(false)
    const closeToast = (name: string): void => {
        setToastDispatcher(prev =>
            prev.map(toast =>
                toast.name === name
                    ? {...toast, status: ToastStatus.statusOff}
                    : toast
            )
        );
        setIsEnableToast(false)
    };

    const clearToast = (name: string) => {
        setToastDispatcher(prev => prev.filter((toast) => toast.name !== name));
    }

    useEffect(() => {
        setIsEnableToast(toast.status === ToastStatus.statusOn)
        const timer = setTimeout(() => {
                closeToast(toast.name);
                clearToast(toast.name)
            },
            toast.timeToOff
        );

        return () => {
            clearTimeout(timer)
        };
    }, [toast.status]);

    return (
        <div className={isEnableToast ? s.toast_open : s.toast_close}>
            <div className={s.toast__name}>"{toast.name}"</div>
            <div className={s.toast__note}>
                add to Cart
                <img className={s.cart__image} src={cart} alt="Cart Icon"/>
            </div>
        </div>
    )
}