import Progress from './progress';

export default function Startscreen({quesNumber,handleAppQuestion, state}) {
    return(
        <>
            <div className="start">
                <h2>Welcome to the React Quiz!</h2>
                <p>{quesNumber} Question to test your react mastery</p>
                <button className="btn btn-ui" onClick={handleAppQuestion}>Let's Start</button>
            </div>
        </>
    )
}