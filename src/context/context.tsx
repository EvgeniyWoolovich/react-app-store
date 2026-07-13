import React, {createContext, ReactNode, useReducer, useState} from "react";
import {getGoodsStorage} from "../utils/storageUtils";
import {reducer, State} from "../reducer/reducer";
import {ItemInfo} from "../type/type";

export type ContextType = State & {
    addGoodInStorage: (card: ItemInfo) => void;
    incrementGoodInStorage: (id: string) => void;
    decrementGoodInStorage: (id: string) => void;
    deleteGoodInStorage: (id: string) => void;
    setStatusCart: () => void;
    setToast: (name: string) => void;
    hideToast: (name: string) => void;
    showToast: (name: string) => void;
    deleteToast: (name: string) => void
}

export const StoreContext = createContext<ContextType>({
    goods: [],
    isOpenCart: false,
    toasts: [],
    addGoodInStorage: () => {
    },
    incrementGoodInStorage: () => {
    },
    decrementGoodInStorage: () => {
    },
    deleteGoodInStorage: () => {
    },
    setStatusCart: () => {
    },
    setToast: () => {
    },
    hideToast: () => {},
    showToast: () => {},
    deleteToast: () => {
    }
});

const initialState: State = {
    goods: getGoodsStorage(),
    isOpenCart: false,
    toasts: []
}

export const ContextProvider = ({children}: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(reducer, initialState)

    const addGoodInStorage = (card: ItemInfo) => {
        dispatch({
            type: 'ADD_GOOD_IN_STORAGE',
            payload: card,
        });
    };

    const incrementGoodInStorage = (id: string) => {
        dispatch({
            type: 'INCREMENT_GOOD_IN_STORAGE',
            payload: id,
        });
    };
    const decrementGoodInStorage = (id: string) => {
        dispatch({
            type: 'DECREMENT_GOOD_IN_STORAGE',
            payload: id,
        });
    };

    const deleteGoodInStorage = (id: string) => {
        dispatch({
            type: 'DELETE_GOOD_IN_STORAGE',
            payload: id,
        });
    };

    const setStatusCart = () => {
        dispatch({
            type: 'SET_STATUS_CART',
            payload: true,
        });
    }

    const setToast = (name: string) => {
        dispatch({
            type: 'SET_TOAST',
            payload: name,
        });
    }

    const hideToast = (name: string) => {
        dispatch({
            type: 'SHOW_TOAST',
            payload: name
        })
    }

    const showToast = (name: string) => {
        dispatch({
            type: 'SHOW_TOAST',
            payload: name
        })
    }

    const deleteToast = (name: string) => {
        dispatch({
            type: 'DELETE_TOAST',
            payload: name
        })
    }

    const value: ContextType = {
        ...state,
        addGoodInStorage,
        incrementGoodInStorage,
        decrementGoodInStorage,
        deleteGoodInStorage,
        setStatusCart,
        setToast,
        hideToast,
        showToast,
        deleteToast,
    };

    console.log(value)

    return <StoreContext.Provider value={value}>
        {children}
    </StoreContext.Provider>
}