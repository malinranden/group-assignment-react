import './Popup.css'

function PopupCharacter(props) {
    return (
        <>
            <div className="background-popup" onClick={props.onClick}>
                <div className="content-popup">
                    <h1>{props.title}</h1>
                    <img src={props.image} alt={props.title} />
                    <p>{props.quote}</p>
                    <button>Play Against {props.title}</button>
                </div>
            </div>
        </>
    )
}

export default PopupCharacter;

                    {openPopup && (
                        <PopupCharacter
                            title={character[0]?.name}
                            image={image[0]}
                            onClick={openGame}
                        />
                    )}