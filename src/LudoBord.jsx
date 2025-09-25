import { useState } from "react";

function LudoBord() {

    let[moves, setMove]=useState({BlueMove:0,RedMove:0,GreenMove:0,YellowMove:0})

    let UpdateYellow=()=>{
        moves.YellowMove +=1
       
        setMove({...moves})

    };
    let UpdateBlue=()=>{
        moves.BlueMove +=1
      
        setMove({...moves})

    };
    let UpdateRed=()=>{
        moves.RedMove +=1
     
        setMove({...moves})

    };
    let UpdateGreen=()=>{
        moves.GreenMove +=1
       
        setMove({...moves})

    };
  
  return (
    <>
      <div style={{backgroundColor:"wheat", width:"500px",height:"500px"}}>
        <h2>game begins!</h2>

        <div className="LudoBord">
          <p>Yellow Moves={moves.YellowMove}</p>
          <button style={{backgroundColor : "yellow"}}onClick={UpdateYellow} >+1</button>
          <p>Green Moves={moves.GreenMove}</p>
          <button style={{backgroundColor:"green"}}onClick={UpdateGreen}>+1</button>
          <p>Red Moves= {moves.RedMove}</p>
          <button style={{backgroundColor:"red"}}onClick={UpdateRed}>+1</button>
          <p>Blue Moves={moves.BlueMove}</p>
          <button style={{backgroundColor:"blue"}}onClick={UpdateBlue}>+1</button>
        </div>
      </div>
    </>
  );
}
export default LudoBord;
