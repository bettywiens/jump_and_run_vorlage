import { Sprite } from "./Sprite.js";
import { IMAGE } from "../images.js";
import { collideWithRectangles } from "../features/collision.js";
import { boundToCanvas } from "../features/boundToCanvas.js";



export class Player extends Sprite 
{
    constructor({ pos }) 
    {
        super(
        {
            pos,
            size: { x: 20, y: 50 },
            drawSize: { x: 46, y: 50},
            vel: { x: 0, y: 0 },
            gravity: 0.7,
            spriteSheet: IMAGE.PLAYER,            
        });
        this.color = "red";
        this.addControls();
        this.features = 
        [
            collideWithRectangles(this), 
            boundToCanvas(this)
        ];
        this.animation.frames = 
        {
            idle: [{ x: 0, y: 0 }],
            picking: [{ x: 1, y: 0 }],
            jumping: [{ x: 2, y: 0 }],
            jumpingSide: [{ x: 3, y: 0 }],
            walking:
            [
                { x: 0, y: 1 },
                { x: 1, y: 1 },
                { x: 2, y: 1 },
                { x: 3, y: 1 },
                { x: 4, y: 1 },
                { x: 5, y: 1 },
                { x: 6, y: 1 },
                { x: 7, y: 1}
            ],
        };
    }

    addControls() 
    {
        document.addEventListener("keydown", (e) => 
        {
            switch (e.key) {
                case "ArrowRight":
                    this.vel.x = 5;
                    break;
                case "ArrowLeft":
                    this.vel.x = -5;
                    break;
                case "ArrowUp":
                    if (this.onGround) 
                    {
                        this.onGround = false;
                        this.vel.y = -17;
                    }

                    break;
            }
        });

        document.addEventListener("keyup", (e) => 
        {
            if (["ArrowRight", "ArrowLeft"].includes(e.key)) 
            {
                this.vel.x = 0;
            }
        });
    }

    calculateStatus()
    {
        this.previousStatus = this.status;
        this.status = 
            this.vel.y != 0 
                ? this.vel.x != 0 
                    ? "jumpingSide" 
                    : "jumping" 
                : this.vel.x != 0  
                ? "walking" 
                : "idle";
    }
}