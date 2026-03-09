import {useEffect} from "react";

export function Timer({dispatch, secondsRemaining}) {
    
    const minutes = Math.floor(secondsRemaining / 60);
    const seconds = secondsRemaining % 60;
    
    
    useEffect(() => {
        const id = setInterval(() => {
            // console.log("Tick");
            dispatch({type: "tick"});
        }, 1000)
        return () => clearInterval(id)
    }, [dispatch]);
    
    return (
        <div className={"timer"}>
            {minutes < 10 && "0"}{minutes}:{seconds<10 && "0"}{seconds}
        </div>
    )
}
