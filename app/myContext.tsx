'use client'
import React, { createContext, useContext, useState } from 'react';

const MyContext = createContext({});

export const MyProvider = ({ children }: any) => {
    const [user, setUser] = useState({ data: {}, updateData: () => { } })
    const handleUpdate = (newData: any) => {
        setUser(prev => ({ ...prev, data: newData }))
    }
    const valueData = {
        data: user.data,
        updateData: handleUpdate
    }

    return (
        <MyContext.Provider value={valueData}>
            {children}
        </MyContext.Provider>
    );
};

export const useMyContext = () => useContext(MyContext);