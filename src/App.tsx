import React from 'react';
import './App.css';
import {Footer} from "./companents/Footer/Footer";
import {Header} from "./companents/Header/Header";
import {Main} from "./companents/Main/Main";
import {Cart} from "./companents/Cart/Cart";
import {ContextProvider} from "./context/context";


function App() {
    return (
        <>
            <ContextProvider>
                <Header/>
                <Main/>
                <Cart/>
                <Footer/>
            </ContextProvider>
        </>
    )
}

export default App;
