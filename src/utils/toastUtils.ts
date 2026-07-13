import {ToastInfo} from "../type/type";

export const addToast = (toasts: ToastInfo[], toastName: string): ToastInfo[] => {
    const copyToast: ToastInfo[] = [...toasts]
    if (!copyToast.length) {
        return [{
            name: toastName,
            timeToOff: 3000,
            isVisible: false
        }]
    }

    copyToast.push({
        name: toastName,
        timeToOff: 3000,
        isVisible: false
    })
    return copyToast
}