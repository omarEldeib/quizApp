import Nextbutton from './nextButton';

export default function Question({question , dispatch, answer , quesNumber , index}) {
    console.log(question);
    const hasAnswered = answer !== null
    return (
        <>
        <div className="question">
            <h4>{question.question}</h4>
            <div className="options ">
            {question.options.map((option , i) => (
            <button
                disabled={hasAnswered}
                key={option}
                className={`btn btn-option 
                ${i === answer ? "answer" : ""} 
                ${hasAnswered ? (i === question.correctOption ? "correct" : "wrong") : ""}`}
                onClick={() => dispatch({ type : 'newAnswer', payload : i })}
            >
                {option}
            </button>
            ))}

            </div>
            {hasAnswered && index < quesNumber - 1 && <Nextbutton text="Next" dispatch={() => dispatch({type:"nextQuestion"})} />}
            {hasAnswered && index === quesNumber - 1 && <Nextbutton text="Finish" dispatch={() => dispatch({type:"finished"})} />}
        </div>
        </>
    );
}