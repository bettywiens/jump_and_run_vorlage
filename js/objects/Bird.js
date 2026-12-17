import { Sprite } from "./Sprite.js";
import { IMAGE } from "../images.js";
import { comeback } from "../features/comeback.js";



export class Bird extends Sprite
{
    constructor({pos, type})
    {
        super(
        { 
            pos, 
            size : { x: 32, y: 32}, 
            vel: { x: 2, y: 0}, 
            spriteSheet: type === "red" ? IMAGE.BIRD_RED : IMAGE.BIRD_WHITE,
        });
        this.animation.frames = 
        {
            walking: 
            [
                { x: 0, y: 3},
                { x: 1, y: 3},
                { x: 2, y: 3},
            ],
        };
        this.animation.speed = 0.1;
        this.threshold = 100;
        this.features = [comeback(this, { threshold: 100, randomTime: 4000 })];
    }
    
    calculateStatus()
    {
        this.status = "walking";
    }
}