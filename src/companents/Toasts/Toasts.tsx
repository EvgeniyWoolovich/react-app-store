import s from './Toasts.module.css'
import React from "react";
import {ToastInfo} from "../../type/type";
import {Toast} from "../Toast/Toast";
import {useStore} from "../../hooks/useStore";

type PropsType = {
    toasts: ToastInfo[]
    setToastDispatcher: React.Dispatch<React.SetStateAction<ToastInfo[]>>,
}

export const Toasts = () => {
    const {toasts} = useStore()
    return (
        <div className={s.toast__wrapper}>
            <div className={s.toast__innerWrapper}>
                {toasts.map((toast) =>
                    <Toast
                        toast={toast}
                        key={toast.name}
                    />
                )}
            </div>
        </div>
    )
}