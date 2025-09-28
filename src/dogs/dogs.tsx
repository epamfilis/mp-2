import type {Dog} from "./types.ts"
import styled from "styled-components";

const DogImage = styled.img`
    display: block;
    margin: 0 auto;
    width: 100%;
    max-width: 50%;
    height: auto; /* Maintains aspect ratio */
`;

const DogName = styled.h3`
    font-size: calc(10px + 1vw);
    text-align: center;
    font-weight: bold;
    font-family: sans-serif;
`;

const DogBreed = styled.p`
    font-size: calc(5px + 1vw);
    text-align: center;
    font-family: sans-serif;
`

export default function Dogs({data}:{data: Dog[]}) {
    return (
        <>
            {
                data.map((Dog)=>
                    <div key={Dog.id}>
                        <DogName>{Dog.name}</DogName>
                        <DogBreed>{Dog.breed}</DogBreed>
                        <DogImage src={Dog.image} alt={Dog.breed}/>
                    </div>
                )
            }
         </>
        )
}