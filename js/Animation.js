export class Animation
{
    constructor({ entity, frames })
    {
        this.entity = entity;
        this.timer = 0;
        this.speed = 0.2;
        this.frames = frames || { idle: [{ x: 0, y: 0 }] };
        this.frame = { x: 0, y: 0 };
    }

    update(deltaTime)
    {
        if(this.entity.previousStatus != this.entity.status)
        {
            this.timer = 0;
        }
        else
        {
            this.timer += deltaTime * this.speed;

            if (this.timer >= this.frames[this.entity.status].length)
            {
                this.timer = 0;
            }
        }

        const index = Math.floor(this.timer);
        this.frame = this.frames[this.entity.status][index];
    
    }

}
