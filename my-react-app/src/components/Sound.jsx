import React, { useEffect, useState } from "react";

function Sound() {
    const [sound, setSound] = useState([]);
    const fetchData = async () => {
        try {
            const response = await fetch("https://api.sampleapis.com/cartoons/cartoons2D");
            const data = await response.json();
            console.log(data);
            setSound(data[1]);
        }
        catch (error) {
            console.log("Error fetching data", error);
        }
    }
    useEffect(() => {fetchData();}, []);  
    return (
        <>
            hello
            {/* <button onClick={sound}>sound</button> */}
            <p>Ttitle: {sound.title} </p>
        </>
    )
}
export default Sound;

// https://assets.mixkit.co/sfx/preview/mixkit-click-melodic-tone-1129.mp3

