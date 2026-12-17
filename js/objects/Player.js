import { Sprite } from "./Sprite.js";
import { canvas, ctx } from "../canvas.js";

const image = new Image();
image.src = "../assets/player/player-spritemap-v9-greenpants-edit.png";

export class Player extends Sprite {
    constructor({ pos }) {
        super({
            pos,
            size: { x: 20, y: 50 },
            drawSize: { x: 46, y: 50},
            vel: { x: 0, y: 0 },
            gravity: 0.7,
        });
        this.color = "red";
        this.addControls();
        this.animationFrames = 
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

    draw()
    {
        let posX = this.pos.x - (this.drawSize.x - this.size.x) / 2;
        let posY = this.pos.y - (this.drawSize.y - this.size.y) / 2;

        ctx.save();

        if (this.orientation == -1)
        {
            ctx.translate(canvas.width, 0);
            ctx.scale(-1,1);
            posX = canvas.width - this.pos.x - this.drawSize.x + (this.drawSize.x - this.size.x) / 2;            
        } 

        ctx.drawImage(image, this.frame.x * this.drawSize.x, this.frame.y * this.drawSize.y, this.drawSize.x, this.drawSize.y, posX, posY, this.drawSize.x, this.drawSize.y);

        ctx.restore();
    }

    addControls() {
        document.addEventListener("keydown", (e) => {
            switch (e.key) {
                case "ArrowRight":
                    this.vel.x = 5;
                    break;
                case "ArrowLeft":
                    this.vel.x = -5;
                    break;
                case "ArrowUp":
                    if (this.onGround) {
                        this.onGround = false;
                        this.vel.y = -17;
                    }

                    break;
            }
        });

        document.addEventListener("keyup", (e) => {
            if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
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