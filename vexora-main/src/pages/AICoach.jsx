import {
  useState
} from "react";

import {
  askAI
} from "../gemini";

import Loader from "../components/Loader";

function AICoach(){

  const [prompt,setPrompt] =
    useState("");

  const [response,setResponse] =
    useState("");

  const [loading,setLoading] =
    useState(false);

  async function handleAsk(){

    if(!prompt) return;

    setLoading(true);

    const reply =
      await askAI(prompt);

    setResponse(reply);

    setLoading(false);

  }

  return (

    <div className="container fade">

      <div
        className="glass"
        style={{
          padding:"30px",
          marginTop:"40px"
        }}
      >

        <h1 className="title">
          Vexora AI Coach 🤖
        </h1>

        <p
          style={{
            color:"#aaa",
            marginTop:"10px"
          }}
        >
          Ask fitness, workout or diet questions
        </p>

        {/* INPUT */}
        <textarea

          value={prompt}

          onChange={(e) =>
            setPrompt(e.target.value)
          }

          placeholder="
Ask something like:
How can I gain muscle fast?
"

          className="ai-input"

        />

        <button
          className="hero-btn"
          onClick={handleAsk}
        >
          Ask AI
        </button>

      </div>

      {/* RESPONSE */}
      {
        loading
        ? <Loader />
        :

        response && (

          <div
            className="glass"
            style={{
              padding:"30px",
              marginTop:"25px",
              marginBottom:"100px"
            }}
          >

            <h2 className="red">
              AI Response 🔥
            </h2>

            <p
              style={{
                marginTop:"20px",
                lineHeight:"1.9",
                color:"#ddd"
              }}
            >
              {response}
            </p>

          </div>

        )
      }

    </div>

  );

}

export default AICoach;