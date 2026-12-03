import { createContext, useEffect, useReducer } from "react";
import type { Profile } from "../types/profile.types";


type Action =
    { type: 'UPDATE_PROFILE', payload: Profile }
    | { type: 'LOAD_PROFILE', payload: Profile }

export type ProfileContextType = {
    profile: Profile
    dispatch: React.Dispatch<Action>
}

export const ProfileContext = createContext<ProfileContextType | null>(null)

export const profileReducer = (state: Profile, action: Action) => {
    switch (action.type) {
        case 'UPDATE_PROFILE':
            return {
                ...state,
                ...action.payload
            }
        case 'LOAD_PROFILE':
            return action.payload
    }
}

export const ProfileProvider = ({ children }: { children: React.ReactNode }) => {
    const [profile, dispatch] = useReducer(profileReducer, {})

    useEffect(() => {
        const saved = localStorage.getItem('profile')
        if(saved) {
            const parsed = JSON.parse(saved)
            dispatch({type: 'LOAD_PROFILE', payload: parsed})
        }
    }, [])

    return (
        <ProfileContext.Provider value={{ profile, dispatch }}>
            {children}
        </ProfileContext.Provider>
    )
}