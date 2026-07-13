import {useContext} from "react";
import {StoreContext} from "../context/context";

export const useStore = () => {
    const context = useContext(StoreContext);

    if (!context) {
        throw new Error("useStore must be used inside ContextProvider");
    }

    return context;
}