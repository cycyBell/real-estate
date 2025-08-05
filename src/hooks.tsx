import {useReducer, ChangeEvent} from 'react';

type State = { 
                name: string; 
                age: number; 
             };
type Action = { type: 'incremented_age'} | { type: 'changed_name'; nextName: string; }

type ReducerType = (state: State, action: Action)=>State;

const reducer: ReducerType = (state, action) => {
    switch(action.type){
        case 'incremented_age': {
            return {
                ...state,
                age : state.age+1
            };
        }
        case 'changed_name':{
            return{
                ...state,
                name: action.nextName,
                
            }
        }
        default:
            throw new Error('Unknown action found: '+ (action as any).type);
       
    }
   
}

function MyComponent(){
    
    const [state, dispatch] = useReducer(reducer, {name: 'Bob', age: 65});

    function handleClick(){
        dispatch({
            type: 'incremented_age'
        });
    }

    function handleNameChange(e: ChangeEvent<HTMLInputElement>){
        dispatch({
            type: 'changed_name', 
            nextName: e.target.value
        })
    }
    return (
        <>
        <p>Hello {state.name}, you're {state.age}</p>
        <input value={state.name}  onChange={handleNameChange}/>
        <button onClick={handleClick}>Increment age</button>
        </>
    );
}
