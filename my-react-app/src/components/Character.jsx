import { useState, useEffect } from "react";
import Card from "./Card";
// import PopupCharacter from "./PopupCharacter";

function Character() {
    const [character, setCharchter] = useState([]);
    const fetchData = async () => {
        try { //https://thesimpsonsapi.com/api // more options of simpsons api stuff
            const response = await fetch("https://thesimpsonsapi.com/api/characters")
            const data = await response.json();
            console.log(data);
            setCharchter(data.results);
        }
        catch (error) {
            console.log("Error fetching data", error);
        }
    }
    const image = {
        0: "https://cdn.thesimpsonsapi.com/500/character/1.webp",
        1: "https://cdn.thesimpsonsapi.com/500/character/2.webp",
        2: "https://cdn.thesimpsonsapi.com/500/character/3.webp",
        3: "https://cdn.thesimpsonsapi.com/500/character/4.webp",
        4: "https://cdn.thesimpsonsapi.com/500/character/5.webp",
    };
    useEffect(() => {fetchData();}, []);

    // const [popupInfo, setPopupInfo] = useState({
    //     title: "This is a window with information", 
    //     info: "This is the information", 
    // }); 

    // const [openPopup, setOpenPopup] = useState(false); 
    // const openGame = () => {
    //     setOpenPopup(false); 
    // };
    return (
        <>
            <div className="opponents-background">
                <h1>Choose your opponent!</h1> 
                <div className="opponents-div">
                    <Card 
                        title={character[0]?.name}
                        image={image[0]}
                        age={character[0]?.age}
                        birthdate={character[0]?.birthdate}
                        occupation={character[0]?.occupation}
                        // onClick={() => setOpenPopup(true)}
                    />
                    <Card 
                        title={character[1]?.name}
                        image={image[1]}
                        age={character[1]?.age}
                        birthdate={character[1]?.birthdate}
                        occupation={character[1]?.occupation}
                    />
                    <Card
                        title={character[2]?.name}
                        image={image[2]}
                        age={character[2]?.age}
                        birthdate={character[2]?.birthdate}
                        occupation={character[2]?.occupation}
                    />
                    <Card 
                        title={character[3]?.name}
                        image={image[3]}
                        age={character[3]?.age}
                        birthdate={character[3]?.birthdate}
                        occupation={character[3]?.occupation}
                    />
                    <Card 
                        title={character[4]?.name}
                        image={image[4]}
                        age={character[4]?.age}
                        birthdate={character[4]?.birthdate}
                        occupation={character[4]?.occupation}
                    />
                </div>
            </div>
        </>
    )
} // wanted me to add a curly brackets, dont know why??
export default Character;
