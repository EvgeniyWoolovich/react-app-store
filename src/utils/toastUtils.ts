import {ToastInfo, ToastStatus} from "../type/type";

export const addToast = (toasts: ToastInfo[], toastName: string): ToastInfo[] => {
    const copyToast: ToastInfo[] = [...toasts]
    if (!copyToast.length) {
        return [{
            name: toastName,
            timeToOff: 3000,
            status: ToastStatus.statusOn
        }]
    }

    copyToast.push({
        name: toastName,
        timeToOff: 3000,
        status: ToastStatus.statusOn
    })
    return copyToast
}