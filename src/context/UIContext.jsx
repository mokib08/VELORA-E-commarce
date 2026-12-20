import { createContext, useContext, useState } from "react";

const UIContext = createContext(null)

export function UIProvider({children}){
    const [menuOpen, setMenuOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [toast, setToast] = useState('')

    const notify = (message) => {
        setToast(message);

        window.clearTimeout(notify.timer);
        notify.timer = window.setTimeout(() => setToast(''), 2200)
    };

    return(
        <UIContext.Provider value={{menuOpen, setMenuOpen, searchOpen, setSearchOpen, notify}}>
            {children}
            {toast && <div className="toast-message" role='status'>{toast}</div> }
        </UIContext.Provider>
    )
}

export const useUI = () => useContext(UIContext)


