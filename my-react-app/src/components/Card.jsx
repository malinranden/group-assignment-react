import './Card.css'
// import PopupCharacter from "./PopupCharacter";

function Card (props) {
    return (
        <>
            <div className="card-container">
                <h1>{props.title}</h1>
                <img src={props.image} alt={props.title} className='img-character' />
                <p>Age: {props.age}</p>
                <p>Birthdate: {props.birthdate}</p>
                <p>Occupation: {props.occupation}</p>
            </div>
        </>
    )
}

export default Card;