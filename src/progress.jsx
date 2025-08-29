export default function Progress({index , quesNumber , points , maxPoints}) {
    return (
        <header className="progress">
            <progress max={quesNumber} value={index + 1}></progress>
            <p>Question <strong>{index + 1}</strong> / {quesNumber}</p>
            <p>{points} / {maxPoints}</p>
        </header>
    );
}