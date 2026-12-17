import { clearCanvas, canvas, ctx } from "./canvas.js";
import { Player } from "./objects/Player.js";
import { Timer } from "./Timer.js";
import { Bird } from "./objects/Bird.js";
import { Background } from "./Background.js";
import { Rectangle } from "./objects/Rectangle.js";
import { IMAGE } from "./images.js";

const TILE_SIZE = 16;

const SOLID_TILES = 
[
    "0,1",
    "0,3",
    "1,0",
    "1,1",
    "1,3",
    "2,1",
    "2,3",

];

const STATUS = 
{
    READY: 1,
    STARTED: 2,
    PAUSED: 3,
};

export class Level 
{
    constructor({ name, rectangles, birdData, playerPos, backgroundData, tileData }) 
    {
        this.tileData = tileData;
        this.backgroundData = backgroundData;
        this.playerPos = playerPos;
        // this.rectangles = rectangles;
        this.birdData = birdData;
        this.name = name;        
        this.timer = new Timer();
        this.timer.update = (deltaTime) => this.update(deltaTime);
        this.status = null;
    }

    makeReady() 
    {
        this.status = STATUS.READY;
        this.drawLevelInfo();
        this.addControls();
    }

    addControls() 
    {
        document.addEventListener("keydown", (e) => 
        {
            if (e.key === " ") 
            {
                if (this.status == STATUS.READY) 
                {
                    this.start();
                } 
                else if (this.status == STATUS.STARTED) 
                {
                    this.pause();
                } 
                else if (this.status == STATUS.PAUSED) 
                {
                    this.resume();
                }
            }
        });
    }

    pause() 
    {
        this.status = STATUS.PAUSED;
        this.timer.pause();
    }

    resume() 
    {
        this.status = STATUS.STARTED;
        this.timer.paused = false;
        this.timer.start();
    }

    drawLevelInfo() 
    {
        clearCanvas("entity");
        ctx.entity.fillText(
            `Press 'Space' to start ${this.name}`,
            canvas.size.x / 2,
            canvas.size.y / 2
        );
    }

    start() 
    {
        this.status = STATUS.STARTED;
        this.objects = 
        {
            players: [new Player({ pos: this.playerPos })],
            birds: this.birdData.map(({ x, y, type }) => new Bird(
                {
                    pos: { x, y },
                    type
                }
            )),            
            rectangles: this.getRectanglesFromTiles(),
        };
        this.background = new Background(this.backgroundData);
        this.objectList = Object.values(this.objects).flat();
        this.drawTiles();
        this.timer.start();
    }

    update(deltaTime) 
    {
        clearCanvas("entity");
        this.objectList.forEach((obj) =>
            obj.update(this.objects, deltaTime)
        );
        this.background.update(deltaTime);
        this.background.draw();
        this.objectList.forEach((obj) => obj.draw());
    }
    
    getRectanglesFromTiles()
    {
        const rectangles = [];
        for (const tileCoord in this.tileData)
        {
            if (SOLID_TILES.includes(tileCoord)) // Beinhaltet nur Elemente mit denen interagiert wird
            {
                const positions = this.tileData[tileCoord];
                for (const pos of positions)
                {
                    const [u, v] = pos.split(",");

                    let u1 = u;
                    let u2 = u;

                    if (u.includes("-"))
                    {
                        [u1, u2] = u.split("-");
                    }

                    let v1 = v;
                    let v2 = v;

                    if (v.includes("-"))
                    {
                        [v1, v2] = v.split("-");
                    }

                    const rect = new Rectangle(
                    {
                        pos: { x: u1 * TILE_SIZE, y: v1 * TILE_SIZE },
                        size: { x: (u2 - u1 + 1) * TILE_SIZE, y: (v2 - v1 + 1) * TILE_SIZE}
                    });
                    rectangles.push(rect);
                }
            }
        }
        return rectangles;
    }

    drawTiles()
    {
        const rectangles = [];
            for (const tileCoord in this.tileData)
            {
                const [x,y] = tileCoord.split(",");
                const positions = this.tileData[tileCoord];

                for (const pos of positions)
                {
                    const [u, v] = pos.split(",");
                    
                    let u1 = u;
                    let u2 = u;

                    if (u.includes("-"))
                    {
                        [u1, u2] = u.split("-");
                    }

                    let v1 = v;
                    let v2 = v;
                    
                    if (v.includes("-"))
                    {
                        [v1, v2] = v.split("-");
                    }

                    for (let p = u1; p <= u2; p++)
                    {
                        for (let q = v1; q <= v2; q++)
                        {
                            ctx.tile.drawImage(IMAGE.TILESET, x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE, p * TILE_SIZE, q * TILE_SIZE, TILE_SIZE, TILE_SIZE);
                        }
                    }
                }
            }
        
    }
}