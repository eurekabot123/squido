"use client"
import React, { createContext, useState, useContext, Dispatch, SetStateAction } from 'react';

export type EditLogoParams = {
    input: string,
    imageUrl: string,
}

type EditLogoType = (data: EditLogoParams) => void

type EditModalContextType = {
    editLogo: EditLogoType;
    setEditLogo: (fn: EditLogoType) => void;
    needCredits: number;
    setEditNeedCredits: (credits: number) => void;
}

const defaultContext: EditModalContextType = {
    editLogo: (data) => {
        console.log("editLogo")
    },
    setEditLogo: (fn) => {
        console.log("setEditLogo")
    },
    setEditNeedCredits: () => {
        console.log("setEditNeedCredits")
    },
    needCredits: 1,
}

export const EditModalContext = createContext<EditModalContextType>(defaultContext);

export function EditModalProvider({ children }: { children: React.ReactNode }) {

    const [fn, setFn] = useState<{
        editLogo: EditLogoType
    }>({
        editLogo: () => {
            return console.log("init editLogo");
        },
    })

    const setEditLogo = (fn: EditLogoType) => {
        setFn((data) => {
            return ({
                ...data,
                editLogo: fn,
            })
        })
    }

    const [needCredits, setEditNeedCredits] = useState(1)

    return (
        <EditModalContext.Provider value={{ editLogo: fn.editLogo, setEditLogo, needCredits, setEditNeedCredits }}>
            {children}
        </EditModalContext.Provider>
    );
}

export function useEditModal() {
    const context = useContext(EditModalContext);
    if (context === undefined) {
        throw new Error('useEditModal must be used within a EditModalProvider');
    }
    return context;
} 