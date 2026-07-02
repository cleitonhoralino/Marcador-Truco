import { useState, useEffect } from "react";

function App() {

  const [pontosA, setPontosA] = useState(0);
  const [pontosB, setPontosB] = useState(0);

  const [jogadorA1, setJogadorA1] = useState("Cleiton");
  const [jogadorA2, setJogadorA2] = useState("João");

  const [jogadorB1, setJogadorB1] = useState("Maria");
  const [jogadorB2, setJogadorB2] = useState("Pedro");

  const [valorTruco, setValorTruco] = useState(1);

  const [vencedor, setVencedor] = useState("");

  const [historico, setHistorico] = useState([]);

  const [partidaIniciada, setPartidaIniciada] = useState(false);



  async function carregarHistorico() {

    const resposta = await fetch(
      "http://localhost:3000/partidas"
    );

    const dados = await resposta.json();

    setHistorico(dados);

  }



  useEffect(() => {

    carregarHistorico();

  }, []);





  function pontoA() {

    setPartidaIniciada(true);


    if (pontosA < 12) {

      const novo = pontosA + valorTruco;


      if (novo >= 12) {

        setPontosA(12);

        setVencedor(
          `🏆 ${jogadorA1} e ${jogadorA2} venceram`
        );

      } else {

        setPontosA(novo);

      }

    }

  }





  function pontoB() {

    setPartidaIniciada(true);


    if (pontosB < 12) {

      const novo = pontosB + valorTruco;


      if (novo >= 12) {

        setPontosB(12);

        setVencedor(
          `🏆 ${jogadorB1} e ${jogadorB2} venceram`
        );

      } else {

        setPontosB(novo);

      }

    }

  }





  function pedirTruco() {

    if (valorTruco === 1) setValorTruco(3);
    else if (valorTruco === 3) setValorTruco(6);
    else if (valorTruco === 6) setValorTruco(9);
    else if (valorTruco === 9) setValorTruco(12);

  }





  async function novaPartida() {


    if (pontosA === 12 || pontosB === 12) {


      await fetch(
        "http://localhost:3000/partidas",
        {

          method:"POST",

          headers:{
            "Content-Type":"application/json"
          },

          body:JSON.stringify({

            duplaA:`${jogadorA1} e ${jogadorA2}`,

            duplaB:`${jogadorB1} e ${jogadorB2}`,

            pontosA,

            pontosB,

            status:"finalizada"

          })

        }

      );


      carregarHistorico();

    }



    setPontosA(0);

    setPontosB(0);

    setValorTruco(1);

    setVencedor("");

    setPartidaIniciada(false);


  }





  async function excluirPartida(id) {


    const confirmar = window.confirm(
      "Excluir essa partida?"
    );


    if(!confirmar) return;



    await fetch(

      `http://localhost:3000/partidas/${id}`,

      {

        method:"DELETE"

      }

    );


    carregarHistorico();

  }





  const caixa = {

    background:"#fff",

    padding:"20px",

    borderRadius:"15px",

    boxShadow:"0 0 10px #ccc",

    width:"300px"

  };



  const input = {

    width:"100px",

    margin:"5px"

  };



  const botao = {

    padding:"10px 15px",

    margin:"5px",

    borderRadius:"8px",

    cursor:"pointer"

  };






  return (

    <div style={{

      textAlign:"center",

      fontFamily:"Arial",

      padding:"20px"

    }}>


      <h1>🃏 Marcador de Truco</h1>




      <div style={{

        display:"flex",

        justifyContent:"center",

        gap:"25px"

      }}>




        <div style={caixa}>


          <h2>Dupla A</h2>


          <input

          style={input}

          disabled={partidaIniciada}

          value={jogadorA1}

          onChange={(e)=>setJogadorA1(e.target.value)}

          />


          +


          <input

          style={input}

          disabled={partidaIniciada}

          value={jogadorA2}

          onChange={(e)=>setJogadorA2(e.target.value)}

          />



          <h1>

          {pontosA}

          </h1>



          <button

          style={botao}

          onClick={pontoA}

          >

          + Ponto

          </button>


        </div>





        <div style={caixa}>


          <h2>Dupla B</h2>



          <input

          style={input}

          disabled={partidaIniciada}

          value={jogadorB1}

          onChange={(e)=>setJogadorB1(e.target.value)}

          />


          +


          <input

          style={input}

          disabled={partidaIniciada}

          value={jogadorB2}

          onChange={(e)=>setJogadorB2(e.target.value)}

          />



          <h1>

          {pontosB}

          </h1>



          <button

          style={botao}

          onClick={pontoB}

          >

          + Ponto

          </button>


        </div>


      </div>





      <h2>

      🔥 Truco vale: {valorTruco}

      </h2>




      <button

      style={botao}

      onClick={pedirTruco}

      >

      Pedir Truco

      </button>




      <br/><br/>




      <button

      style={botao}

      onClick={novaPartida}

      >

      🆕 Nova Partida

      </button>




      <h2>

      {vencedor}

      </h2>




      <hr/>




      <h2>

      📜 Histórico

      </h2>




      {

      historico.map((partida)=>(


        <div

        key={partida._id}

        style={{

          margin:"10px auto",

          padding:"10px",

          width:"450px",

          border:"1px solid #ccc",

          borderRadius:"10px"

        }}

        >


          <p>

          🏆 {partida.duplaA}

          {" "}

          {partida.pontosA}

          {" x "}

          {partida.pontosB}

          {" "}

          {partida.duplaB}


          </p>



          <button

          style={botao}

          onClick={()=>excluirPartida(partida._id)}

          >

          🗑 Excluir

          </button>


        </div>


      ))

      }



    </div>

  );

}


export default App;