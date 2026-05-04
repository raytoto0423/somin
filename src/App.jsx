import { useState } from "react";
import "./App.css";

function App() {
    const [noPos, setNoPos] = useState(null);
    const [scale, setScale] = useState(1);

    const moveNoButton = () => {
        const x = Math.random() * 80 + 10;
        const y = Math.random() * 70 + 20;

        setNoPos({ x, y });
        setScale(prev => prev + 0.3);
    };

    const reset = () => {
        setNoPos(null);
        setScale(1);
        alert("나도 사랑해 ❤️");
    };

    return (
        <div className="container">
            <h1>사랑해 ❤️</h1>

            <div className="buttons">
                {/* YES */}
                <button
                    className="yes"
                    style={{ transform: `scale(${scale})` }}
                    onClick={reset}
                >
                    나도 사랑해 💚
                </button>

                {/* NO */}
                <button
                    className="no"
                    onMouseEnter={moveNoButton}
                    onClick={moveNoButton}
                    onTouchStart={moveNoButton}
                    style={
                        noPos
                            ? {
                                position: "absolute",
                                left: `${noPos.x}%`,
                                top: `${noPos.y}%`,
                                transform: "translate(-50%, -50%)",
                            }
                            : {}
                    }
                >
                    고민좀해보고~
                </button>
            </div>
        </div>
    );
}

export default App;