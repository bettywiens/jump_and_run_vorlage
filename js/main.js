import { level1 } from "./levels/level1.js";
import { preloadImages } from "./images.js";

preloadImages(() => 
{
    level1.makeReady();
});