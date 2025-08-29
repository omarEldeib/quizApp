import { useEffect, useReducer } from 'react';
import './App.css';
import Header from './header';
import Main from './main';
import Loader from './loader';
import Error from './error';
import Startscreen from './startscreen';
import Question from './question';
import Nextbutton from './nextButton';
import Progress from './progress';
import FinishScreen from './finishscreen';


const initialState = {
  questions : [],
  status : 'loading',
  index : 0,
  answer: null,
  points: 0
}



function reducer(state , action){
  switch(action.type){
    case 'dataReceived' :
      return {...state , questions : action.payload , status : 'ready'}
    case 'dataFailed' :
      return {...state , status : 'error'}
    case 'active' :
      return {...state , status : 'active'}
    case 'newAnswer' :  
      const question = state.questions[state.index]
      return {...state , answer : action.payload , points: action.payload === question.correctOption ? state.points + question.points : state.points}
    case 'nextQuestion':
      return {...state , index : state.index + 1 , answer : null}  
    case 'finished' :
      return {...state , status : 'finished'}  
    case "restart":
      return {
        ...state,
        status: "ready",
        index: 0,
        answer: null,
        points: 0
      };
    default :
      throw new Error('Unknown action type')    
  }

}

function App() {
  const [state , dispatch] = useReducer(reducer , initialState);
  useEffect(function(){
    fetch('/questions.json').then(res=>res.json())
    .then(data => dispatch({type:'dataReceived' , payload : data.questions}))
    .catch(err => dispatch({type:'dataFailed'}))
  },[])

  const handleAppQuestion = function(){
    dispatch({type : 'active'})
  }

  return (
    <div className="App">
      <Header />
      <Main>
        {state.status === "loading" && <Loader />}
        {state.status === "error" && <Error />}
        {state.status === "ready" && <Startscreen quesNumber={state.questions.length} handleAppQuestion={handleAppQuestion} state={state}/>}
        {state.status === "active" && (
          <>
            <Progress 
              index={state.index} 
              quesNumber={state.questions.length} 
              points={state.points}
              maxPoints={state.questions.reduce((prev, cur) => prev + cur.points, 0)}
            />
            {state.questions[state.index] && (
              <Question
                question={state.questions[state.index]}
                dispatch={dispatch}
                answer={state.answer}
                index={state.index}
                quesNumber={state.questions.length}
              />
            )}
          </>
        )}
        {state.status === "finished" && <FinishScreen points={state.points} maxPoints={state.questions.reduce((prev, cur) => prev + cur.points, 0)} dispatch={dispatch}/>}
      </Main>
    </div>
  );
}

export default App;
