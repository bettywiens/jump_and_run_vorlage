export const IMAGE = 
{
    PLAYER: null,
    BIRD_RED: null,
    BIRD_WHITE: null,
    TILEMAP: null,
    CLOUDS: null,
};

const sources = 
[
    {
        name: "PLAYER",
        src: "../assets/player/player-spritemap-v9-greenpants-edit.png"
    },
    {
        name: "BIRD_RED",
        src: "../assets/bird/bird_2_cardinal.png"
    },
    {
        name: "BIRD_WHITE",
        src: "../assets/bird/bird_1_white.png"
    },
    {
        name: "CLOUDS",
        src: "../assets/clouds/clouds-small.png"
    },
    {
        name: "TILESET",
        src: "../assets/tiles/goodly-1x.png"
    }
]

export function preloadImages(callback)
{
    function preloadImage(i)
    {
        if (i == sources.length)
        {
            callback();
        }
        else
        {
            const img = new Image();
            img.onload = () =>
            {
                preloadImage(i+1);
            }
            IMAGE[sources[i].name] = img;
            img.src = sources[i].src;
        }
    }
    preloadImage(0);
}