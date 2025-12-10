import './GameUI.css'
import { useLocation } from 'react-router-dom';

function Game () {
    const { state } = useLocation();
    const background = state?.background;
    return (
        <>
            Hej
            <div className="background-game"
                style={{
                    backgroundImage:`url(${background})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    // other styling for image
                }}
            >
            </div>
        </>
    )
}

export default Game;