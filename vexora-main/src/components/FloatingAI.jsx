import {
  Bot
} from "lucide-react";

import {
  useNavigate
} from "react-router-dom";

function FloatingAI(){

  const navigate = useNavigate();

  return (

    <button
      className="floating-ai"
      onClick={() => navigate("/ai")}
    >

      <Bot size={28} />

    </button>

  );

}

export default FloatingAI;