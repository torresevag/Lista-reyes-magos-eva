import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [regalo, setRegalo] = useState('');
  const [regalosList, setRegalosList]= useState([]);


  const fixComments = (regalito) => {
    regalito.preventDefault();
    setRegalosList([...regalosList, regalo]);
    setRegalo('');

}

const reset = () =>{
  setRegalosList([]);
}


  return (
    <>
    <div className="contenedor">
   
    <h1 className="titulo">Carta a los reyes magos</h1>
    <h2 className="reyes">🤴🏽🫅🏻🤴🏿</h2>
<div>
  
   {regalosList.map((regalito,index)=>(
   <div key={index}
   className="regalo-item">
    <h2 className="regalos">🎄{regalito}</h2>
    </div>))} 
    
    <textarea
    className="textarea"
    type="text"
    placeholder="Añade tu regalo soñado..."
    value={regalo}
    onChange={(regalito)=>setRegalo(regalito.target.value)}
    >

    </textarea>
    <br/>
    <button onClick={fixComments}
    className="btn" type="submit">
      AÑADIR🎁
      </button>

      <button className="reset-btn" type="submit" onClick={reset}>
        RESET
        </button>
</div>

    
    </div>
    </>
  )
};

export default App
