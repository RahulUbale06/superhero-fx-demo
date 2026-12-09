
import { SuperheroFX } from "superhero-fx";
import "../style.css";

// Check package import
console.log("SuperheroFX:", typeof SuperheroFX);
console.log("Class name:", SuperheroFX.name);

// Initialize superhero
const hero = new SuperheroFX({
    container: document.querySelector("#app"),
    theme: "classic",
    speed: 1,
    position: {
        x: 0.50,
        y: 0.30
    },
    size: {
        width: 180,
        height: 225
    }
});

// Wait for initialization and start animation
await hero.ready;
await hero.start();

console.log("SuperheroFX is running!");

// Keep a reference for testing lifecycle methods
window.superhero = hero;
