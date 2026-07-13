import s from './Toast.module.css'
import React, {useEffect} from "react";
import cart from "../../assets/cart.svg";
import {ToastInfo} from "../../type/type";
import {useStore} from "../../hooks/useStore";

type PropsType = {
    toast: ToastInfo,
}

export const Toast = ({toast}: PropsType) => {
    const {setToast, deleteToast, hideToast, showToast} = useStore()
    const closeToast = (name: string): void => {
        setToast(name)
        hideToast(name)
    };

    const clearToast = (name: string) => {
        deleteToast(name)
    }

    useEffect(() => {
        showToast(toast.name)
        const timer = setTimeout(() => {
                closeToast(toast.name);
                clearToast(toast.name)
            },
            toast.timeToOff
        );

        return () => {
            clearTimeout(timer)
        };
    }, [toast.isVisible]);

    return (
        <div className={toast.isVisible ? s.toast_open : s.toast_close}>
            <div className={s.toast__name}>"{toast.name}"</div>
            <div className={s.toast__note}>
                add to Cart
                <img className={s.cart__image} src={cart} alt="Cart Icon"/>
            </div>
        </div>
    )
}