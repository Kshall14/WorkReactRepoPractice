import React, {createContext,useState} from 'react'
const defaultState={
    count:0,
    setCount: ()=>{},
};

export const CounterContext = createContext(defaultState);

export const CounterProvider = ({children})=>{
    const [count,setCount] = useState(0);
    return(
    <CounterContext.Provider value ={{count, setCount}}>
        {children}
    </CounterContext.Provider>
    );
};