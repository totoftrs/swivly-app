import type { LinkDraft } from "../types/links.types"
import { createContext, useEffect, useReducer, useRef } from "react"

type Action =
    | { type: 'ADD_LINK'; payload: LinkDraft }
    | { type: 'REMOVE_LINK'; payload: number }
    | { type: 'UPDATE_LINK'; payload: LinkDraft }
    | { type: 'LOAD_LINKS'; payload: LinkDraft[] }

export type LinkContextType = {
    links: LinkDraft[]
    addLink: () => void
    removeLink: (id: number) => void
    updateLink: (link: LinkDraft) => void
}

export const LinksContext = createContext<LinkContextType | null>(null)

export const linksReducer = (state: LinkDraft[], action: Action) => {
    switch (action.type) {
        case 'ADD_LINK':
            return [...state, action.payload]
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
    const isFirstRender = useRef(true)

    const addLink = () => {
        dispatch({ type: 'ADD_LINK', payload: { id: Date.now(), platform: '', url: '' } })
    }

    const removeLink = (id: number) => {
        dispatch({ type: 'REMOVE_LINK', payload: id })
    }

    const updateLink = (link: LinkDraft) => {
        dispatch({ type: 'UPDATE_LINK', payload: link })
    }

    useEffect(() => {
        const saved = localStorage.getItem('links')
        if (saved) {
            const parsed = JSON.parse(saved)
            dispatch({ type: 'LOAD_LINKS', payload: parsed })
        }
    }, [])
    

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false
            return
        }
        localStorage.setItem('links', JSON.stringify(links))
    }, [links])

    return (
        <LinksContext.Provider value={{ links, addLink, removeLink, updateLink }}>
            {children}
        </LinksContext.Provider>
    )
}
