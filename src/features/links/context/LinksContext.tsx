import type { LinkDraft } from "../types/links.types"
import { createContext, useEffect, useReducer } from "react"

type Action =
    | { type: 'ADD_LINK'; payload: LinkDraft }
    | { type: 'REMOVE_LINK'; payload: number }
    | { type: 'UPDATE_LINK'; payload: LinkDraft }
    | { type: 'LOAD_LINKS'; payload: LinkDraft[ ] }

export type LinkContextType = {
    links: LinkDraft[]
    dispatch: React.Dispatch<Action>
}

export const LinksContext = createContext<LinkContextType | null>(null)

export const linksReducer = (state: LinkDraft[], action: Action) => {
    switch (action.type) {
        case 'ADD_LINK':
            return [
                ...state,
                action.payload
            ]
        case 'REMOVE_LINK':
            return state.filter(elem => elem.id !== action.payload)
        case 'UPDATE_LINK':
            return state.map(elem => elem.id === action.payload.id ? action.payload : elem)
        case 'LOAD_LINKS':
            return action.payload
    }
}

export const LinksProvider = ({ children }: { children: React.ReactNode }) => {

    const [links, dispatch] = useReducer(linksReducer, [])

    useEffect(() => {
        const saved = localStorage.getItem('links')
        if(saved) {
            const parsed = JSON.parse(saved)
            dispatch({type: 'LOAD_LINKS', payload: parsed})
        }
    },[])
    return (
        <LinksContext.Provider value={{ links, dispatch }}>
            {children}
        </LinksContext.Provider>
    )
}