import s from './Toasts.module.css'
import React from "react";
import {ToastInfo} from "../../type/type";
import {Toast} from "../Toast/Toast";

type PropsType = {
    toasts: ToastInfo[]
    setToastDispatcher: React.Dispatch<React.SetStateAction<ToastInfo[]>>,
}

export const Toasts = (props: PropsType) => {
    return (
        <div className={s.toast__wrapper}>
            <div className={s.toast__innerWrapper}>
                {props.toasts.map((toast) =>
                    <Toast
                        toast={toast}
                        setToastDispatcher={props.setToastDispatcher}
                        key={toast.name}
                    />
                )}
            </div>
        </div>
    )
}