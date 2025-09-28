import { useState, useEffect } from 'react'
import Dogs from "./dogs/dogs.tsx";
import type {Dog} from "./dogs/types.ts";
import styled from "styled-components";

const ParentDiv=styled.div`
    width: 80vw;
    margin: auto;
    border: 0.5vw grey solid;
    background-color: beige;
`;

const PageTitle = styled.h1`
    font-size: calc(10px + 2vw);
    text-align: center;
    font-weight: bold;
    font-family: sans-serif;
    margin: 2vw auto;
`


export default function App() {
    const [data, setData] = useState<Dog[]>([]);

    useEffect(() => {
        async function fetchRandomDogs() {
            const dogs = [];
            // Fetch 20 random dog images
            for (let i = 0; i < 20; i++) {
                try {
                    const response = await fetch("https://dog.ceo/api/breeds/image/random");
                    const dogData = await response.json();

                    // Extract breed from image URL (e.g., "hound-afghan" from the URL)
                    const imageUrl = dogData.message;
                    const urlParts = imageUrl.split("/");
                    const breedRaw = urlParts[urlParts.indexOf("breeds") + 1];
                    const breedSplit = breedRaw.split("-")
                    let breed = breedSplit[0];
                    if (breedSplit.length == 1) {
                        breed = breedSplit[0];
                    }
                    else {
                        breed = breedSplit[1] + " " + breedSplit[0];
                    }

                    dogs.push({
                        id: i + 1,
                        name: `Dog ${i + 1}`,
                        breed: breed,
                        image: imageUrl
                    });
                } catch (e) {
                    console.log(`Error fetching dog:`+e, e);
                }
            }
            setData(dogs);
        }

        fetchRandomDogs()
            .then(() => console.log("Everything is good"))
            .catch((e) => console.log("This error: " + e + " occurred."))
    }, []);

    return (
        <ParentDiv>
            <PageTitle>20 Random Pictures of Dogs</PageTitle>
            <Dogs data={data}/>
        </ParentDiv>
    )
}