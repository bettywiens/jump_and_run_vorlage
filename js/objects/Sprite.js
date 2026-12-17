import { Rectangle } from "./Rectangle.js";
import { ctx, canvas } from "../canvas.js";
import { Animation } from "../Animation.js";

export class Sprite extends Rectangle 
{
    constructor({ pos, size, drawSize, spriteSheet, vel, gravity}) 
    {
        super({ pos, size });
        this.drawSize = drawSize || {...size};
        this.spriteSheet = spriteSheet;
        this.vel = vel || { x: 0, y: 0 };
        this.ppos = { ...this.pos };
        this.gravity = gravity || 0;
        this.status = "idle";
        this.previousStatus = this.status;
        this.animation = new Animation({entity: this});        
        this.orientation = +1;
        this.features = [];
    }

    draw()
    {
        let posX = this.pos.x - (this.drawSize.x - this.size.x) / 2;
        let posY = this.pos.y - (this.drawSize.y - this.size.y) / 2;

        ctx.entity.save();

        if (this.orientation == -1)
        {
            ctx.entity.translate(canvas.size.x, 0);
            ctx.entity.scale(-1,1);
            posX = canvas.size.x - this.pos.x - this.drawSize.x + (this.drawSize.x - this.size.x) / 2;            
        } 

        ctx.entity.drawImage(this.spriteSheet, this.animation.frame.x * this.drawSize.x, this.animation.frame.y * this.drawSize.y, this.drawSize.x, this.drawSize.y, posX, posY, this.drawSize.x, this.drawSize.y);

        ctx.entity.restore();
    }

    get prevLeft() 
    {
        return this.ppos.x;
    }

    get prevRight() 
    {
        return this.ppos.x + this.size.x;
    }

    get prevTop() 
    {
        return this.ppos.y;
    }

    get prevBottom() 
    {
        return this.ppos.y + this.size.y;
    }

    applyPhysics(deltaTime) 
    {
        this.ppos = { ...this.pos };
        this.onGround = false;
        this.vel.y += this.gravity * deltaTime;
        this.pos.y += this.vel.y * deltaTime;
        this.pos.x += this.vel.x * deltaTime;
    }

    update(objects, deltaTime) 
    {
        this.applyPhysics(deltaTime);
        
        for (const feature of this.features)
        {
            feature(objects);
        }

        this.previousStatus = this.status;
        this.calculateStatus();

        if (this.vel.x != 0)
        {
            this.orientation = this.vel.x > 0 ? +1 : -1;
        }

        this.animation.update(deltaTime);
    }

    calculateStatus()
    {
        return;
    }
}