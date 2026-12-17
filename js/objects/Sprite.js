import { Rectangle } from "./Rectangle.js";
import { collide } from "../collision.js";
import { ctx } from "../canvas.js";

export class Sprite extends Rectangle {
    constructor({ pos, size, drawSize, spriteSheet, vel, gravity }) {
        super({ pos, size });
        this.drawSize = drawSize || {...size};
        this.vel = vel || { x: 0, y: 0 };
        this.ppos = { ...this.pos };
        this.gravity = gravity || 0;
        this.status = "idle";
        this.previousStatus = this.status;
        this.animationFrames = 
        {
            idle: [{ x: 0, y: 0 }],
        };
        this.frame = { x: 0, y: 0 };
        this.animationTimer = 0;
        this.animationSpeed = 0.2;
        this.orientation = +1;
    }

    get prevLeft() {
        return this.ppos.x;
    }

    get prevRight() {
        return this.ppos.x + this.size.x;
    }

    get prevTop() {
        return this.ppos.y;
    }

    get prevBottom() {
        return this.ppos.y + this.size.y;
    }

    applyPhysics(deltaTime) {
        this.ppos = { ...this.pos };
        this.onGround = false;
        this.vel.y += this.gravity * deltaTime;
        this.pos.y += this.vel.y * deltaTime;
        this.pos.x += this.vel.x * deltaTime;
    }

    update(objects, deltaTime) {
        this.applyPhysics(deltaTime);
        for (const obj of objects.rectangles) {
            collide.above(this, obj);
            collide.below(this, obj);
            collide.left(this, obj);
            collide.right(this, obj);
        }
        this.boundToCanvas();
        this.calculateStatus();
        if (this.vel.x != 0)
        {
            this.orientation = this.vel.x > 0 ? +1 : -1;
        }
        this.updateAnimation(deltaTime);
        ctx.fillText(this.status, 100, 100);
    }

    calculateStatus()
    {
        return;
    }

    updateAnimation(deltaTime)
    {
        const speed = this.animationSpeed;

        if(this.previousStatus != this.status)
        {
            this.animationTimer = 0;
        }
        else
        {
            this.animationTimer += deltaTime * speed;

            if (this.animationTimer >= this.animationFrames[this.status].length)
            {
                this.animationTimer = 0;
            }
        }

        const index = Math.floor(this.animationTimer);
        this.frame = this.animationFrames[this.status][index];
    }

    boundToCanvas() {
        if (this.left < 0) {
            this.setLeft(0);
        }
        if (this.right > canvas.width) {
            this.setRight(canvas.width);
        }

        if (this.bottom > canvas.height) {
            this.setBottom(canvas.height);
        }
    }
}