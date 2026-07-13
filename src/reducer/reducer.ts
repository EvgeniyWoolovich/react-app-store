import {StorageGood} from "../type/typeStorageGoods";
import {ItemInfo, ToastInfo} from "../type/type";
import {getGoodsStorage} from "../utils/storageUtils";

export type State = {
    goods: StorageGood[];
    isOpenCart: boolean;
    toasts: ToastInfo[]
}
export type Action =
    | {
    type: 'ADD_GOOD_IN_STORAGE';
    payload: ItemInfo;
}
    | {
    type: 'INCREMENT_GOOD_IN_STORAGE';
    payload: string;
}
    | {
    type: 'DECREMENT_GOOD_IN_STORAGE';
    payload: string;
}
    | {
    type: 'DELETE_GOOD_IN_STORAGE';
    payload: string;
}
    | {
    type: 'SET_STATUS_CART';
    payload: boolean;
}
    | {
    type: 'SET_TOAST';
    payload: string;
}
    | {
    type: 'SET_TOAST_STATUS';
    payload: string,
}
    | {
    type: 'DELETE_TOAST';
    payload: string,
}
    | {
    type: 'SHOW_TOAST';
    payload: string,
}
    | {
    type: 'HIDE_TOAST';
    payload: string,
};

export const reducer = (state: State, {type, payload}: Action) => {
    switch (type) {
        case 'ADD_GOOD_IN_STORAGE': {
            const good: StorageGood = {
                id: payload.id,
                name: payload.name,
                price: payload.price.finalPrice,
                count: 1,
            };

            const data: StorageGood[] | undefined = getGoodsStorage()
            if (!data) {
                return {
                    ...state,
                    goods: [good]
                }
            }

            if (state.goods.find((element: StorageGood): boolean => element.id === payload.id)) {
                return {
                    ...state
                }
            }

            localStorage.setItem('goods', JSON.stringify([...state.goods, good]))

            return {
                ...state,
                goods: [...state.goods, good],
            }
        }
        case 'INCREMENT_GOOD_IN_STORAGE': {
            const goods = state.goods.map(good => good.id === payload
                ? {
                    ...good,
                    count: good.count + 1
                }
                : good
            )

            localStorage.setItem('goods', JSON.stringify(goods));
            return {
                ...state,
                goods
            }
        }
        case 'DECREMENT_GOOD_IN_STORAGE': {
            const goods = state.goods.map(good => good.id === payload
                ? {
                    ...good,
                    count: good.count - 1
                }
                : good
            )

            localStorage.setItem('goods', JSON.stringify(goods));
            return {
                ...state,
                goods
            }
        }
        case 'DELETE_GOOD_IN_STORAGE':
            const goods = state.goods.filter((good) => good.id !== payload)

            localStorage.setItem('goods', JSON.stringify(goods));
            return {
                ...state,
                goods
            }
        case 'SET_STATUS_CART': {
            return {
                ...state,
                isOpenCart: !state.isOpenCart
            }
        }
        case'SET_TOAST': {
            const toasts = [...state.toasts]

            if (toasts.find((toast) => toast.name === payload)) {
                return {
                    ...state
                }
            }

            const template =
                {
                    name: payload,
                    timeToOff: 3000,
                    isVisible: false,
                } as ToastInfo

            return {
                ...state,
                toasts: toasts ? [...toasts, template] : [template]
            }
        }
        case 'SHOW_TOAST':
            return {
                ...state,
                toasts: state.toasts.map(toast =>
                    toast.name === payload
                        ? {...toast, isVisible: true}
                        : toast
                ),
            };

        case 'HIDE_TOAST':
            return {
                ...state,
                toasts: state.toasts.map(toast =>
                    toast.name === payload
                        ? {...toast, isVisible: false}
                        : toast
                ),
            };
        case 'DELETE_TOAST': {
            const toasts: ToastInfo[] = [...state.toasts]
            if (!toasts.length) {
                return state
            }

            return {
                ...state,
                toasts: toasts.filter((toast) => toast.name !== payload)
            }
        }
        default:
            return state
    }
}