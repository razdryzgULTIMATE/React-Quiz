export function Progress({index, questionLength, points, maxPoints, answer}) {
    return (
        <header className="progress">
            
            <progress max={questionLength} value={index + Number(answer !== null)}/>
            
            <p>Question <strong>{index + 1}</strong>/{questionLength}</p>
            
            <p>Points <strong>{points}</strong>/{maxPoints}</p>
        </header>
    )
}
