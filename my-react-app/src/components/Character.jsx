import { useState, useEffect } from "react";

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
    const IMAGE_MAP = {
        1: "https://upload.wikimedia.org/wikipedia/en/0/02/Homer_Simpson_2006.png",
        2: "https://upload.wikimedia.org/wikipedia/en/1/16/Marge_Simpson.png",
        3: "https://cdn.pixabay.com/photo/2015/03/01/21/44/bart-655318_1280.png",
        4: "https://upload.wikimedia.org/wikipedia/en/e/ec/Lisa_Simpson.png",
        5: "https://upload.wikimedia.org/wikipedia/en/0/0b/Maggie_Simpson.png"
    };
    useEffect(() => {fetchData();}, []);
    return (
        <>
            <p>Play rock, paper, scissors against {character[0]?.name}!</p> 
            <img
                src={IMAGE_MAP[1]} // this is the const IMAGE_MAP array
                alt={character[0]?.name} // this is the array from the simpsons api website
                style={{ width: "200px" }}
            />
            <ul>
                <li>Age: {character[0]?.age}</li>
                <li>Name: {character[0]?.name}</li>
                <li>Occupation: {character[0]?.occupation}</li>
            </ul>
            <button>Start game</button>

            {/* if we want several options as characters? */}
            {/* <div>
                    <p>Age:{character[2]?.age}</p>
            </div> */}
        </>
    )
}
export default Character;







// import { useEffect, useState } from "react";

// const IMAGE_MAP = {
//   1: "https://upload.wikimedia.org/wikipedia/en/0/02/Homer_Simpson_2006.png",
//   2: "https://upload.wikimedia.org/wikipedia/en/1/16/Marge_Simpson.png",
//   3: "https://cdn.pixabay.com/photo/2015/03/01/21/44/bart-655318_1280.png",
//   4: "https://upload.wikimedia.org/wikipedia/en/e/ec/Lisa_Simpson.png",
//   5: "https://upload.wikimedia.org/wikipedia/en/0/0b/Maggie_Simpson.png"
// };

// function Character() {
//   const [character, setCharacter] = useState(null);

//   const fetchData = async () => {
//     try {
//       const response = await fetch("https://thesimpsonsapi.com/api/characters/3");
//       const data = await response.json();
//       setCharacter(data);
//     } catch (error) {
//       console.log("Error fetching data", error);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   return (
//     <>
//       <p>Hello</p>

//       {character && (
//         <>
//           <p>Name: {character.name}</p>
//           <p>Age: {character.age}</p>

//           {/* Use mapped image instead of broken API image */}
//           <img
//             src={IMAGE_MAP[character.id]}
//             alt={character.name}
//             style={{ width: "200px" }}
//           />
//         </>
//       )}
//     </>
//   );
// }

// export default Character;
