import { Level } from "../Level.js";
import { Rectangle } from "../objects/Rectangle.js";

export const level1 = new Level(
{
    name: "Level 1",
    tileData:
    {
        // "Bildposition Bilddatei": "Position tile auf Canvas (30x40 Tiles(16px))"
        "1,1": ["0-39,29", "22,21", "31-34,10", "0-10,6"], // Boden / Mitte Oben Plattform
        "0,0": ["1,28", "3,28", "15,28","37-38,28", "2,5", "33,9"], // Gras
        "0,1": ["21,21", "30,10"], // linkes Obere Ende Platform
        "0,3": ["21,22", "30,11"], // linkes untenere Ende Platform
        "2,1": ["23,21", "35,10", "11,6"], // rechtes obere Ende Platform
        "2,3": ["23,22", "35,11", "11,7"], // rechtes untere Ende Platform
        "1,3": ["22,22", "31-34,11", "0-10,7"], // mitte unteres Ende Platform
        "1,0": ["20,8"], // Einzelne Plattform,
        "4,0": ["12, 28"], // Schild nach rechts
        "4,2": ["21,23", "31,12"], // Schatten Wand links
        "5,2": ["0-4,8", "22,23", "32-33,12"], // Schatten Wand mitte
        "6,2": ["5,8", "23,23", "34,12"], // Schatten Wand rechts
        "4,3": ["21,24-28", "31,13-28"], // Wand links
        "5,3": ["0-4, 9-28", "22,24-28", "32-33,13-28"], // Wand mitte
        "6,3": ["5, 9-28", "23, 24-28", "34, 13-28"], // Wand rechts

        
        
    },
    playerPos: 
    { 
        x: 20, 
        y: 300 
    },
    birdData:
    [{
        x: 100,
        y: 20,
        type: "red",
    },
    {
        x: 50,
        y: 20,
        type: "white",
    }],
    backgroundData: 
    { 
        name: "CLOUDS", 
        color: "skyblue" 
    },
});