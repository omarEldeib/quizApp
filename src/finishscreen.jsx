import Nextbutton from "./nextButton";

export default function Finishscreen({points , maxPoints , dispatch}) {
    return (
        <p className="result">
            You scored {points} points! of {maxPoints}.
            <Nextbutton  text="Restart Quiz" dispatch={() => dispatch({type:"restart"})} />
        </p>
    );
}