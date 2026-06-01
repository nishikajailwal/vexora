const API_KEY =
  import.meta.env.VITE_OPENROUTER_API_KEY;

export async function askAI(prompt){

  try{

    const response =
      await fetch(

        "https://openrouter.ai/api/v1/chat/completions",

        {

          method:"POST",

          headers:{

  "Authorization":
  `Bearer ${API_KEY}`,

  "Content-Type":
  "application/json",

  "HTTP-Referer":
  "http://localhost:5173"

},

          body:JSON.stringify({

            model:
            "openai/gpt-3.5-turbo",

            messages:[

              {
                role:"system",

                content:
                "You are Vexora AI, a professional fitness coach."
              },

              {
                role:"user",

                content:prompt
              }

            ]

          })

        }

      );

    const data =
      await response.json();

    console.log(data);

    return data
      ?.choices?.[0]
      ?.message?.content
      ||
      "No response.";

  }

  catch(error){

    console.log(error);

    return "AI unavailable right now.";

  }

}