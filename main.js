let box1 = document.getElementById('box1');
let h2 = document.querySelector('h2');
let p = document.querySelector('p');
 
let button=document.querySelector( 'button')


const colors =[ "#0048ba", "#b0bf1a", "#7cb9e8", "#c9ffe5", "#b284be", "#5d8aa8", "#00308f", "#72a0c1", "#af002a", "#f0f8ff",
  "#e32636", "#c46210", "#efdecd", "#e52b50", "#3b7a57", "#ffbf00", "#9966cc", "#a4c639", "#cd9575", "#665d1e",
  "#915c83", "#841b2d", "#faebd7", "#008000", "#8db600", "#fbceb1", "#00ffff", "#7fffd4", "#d0ff14", "#4b5320",
  "#3b444b", "#8f9779", "#e9d66b", "#b2beb5", "#87a96b", "#ff9966", "#a52a2a", "#fdee00", "#6e7f80", "#568203",
  "#007fff", "#f0ffff", "#89cff0", "#a1caf1", "#f4c2c2", "#fefefa", "#ff91af", "#21abcd", "#fae7b5", "#ffe335",
  "#e0218a", "#7c0a02", "#848482", "#98777b", "#bcd4e6", "#9f8170", "#f5f5dc", "#2e5894", "#9c2542", "#ffe4c4",
  "#3d2b1f", "#967117", "#cae00d", "#bfff00", "#fe6f5e", "#bf4f51", "#000000", "#3d0c02", "#54626f", "#3b3c36",
  "#bfafb2", "#ffebcd", "#a57164", "#318ce7", "#ace5ee", "#faf0be", "#660000", "#0000ff", "#a2a2d0", "#6699cc",
  "#0d98ba", "#126180", "#8a2be2", "#4f86f7", "#00dddd", "#8a2be2", "#de5d83", "#79443b", "#0047ab", "#e3dac9",
  "#006a4e", "#873260", "#0070ff", "#87413f", "#cb4154", "#66ff00", "#d891ef", "#1974d2", "#ffaa1d", "#f4bbff"
];

//fuction//
 const getQuote = async () => {

    const response = await fetch('https://dummyjson.com/quotes/random')
    const data = await response.json()

    h2.innerText = data.quote
    p.innerText = data.author
}


let count = 0

const changeColor =() => {
    
    box1.style. backgroundColor = colors[count];
    getQuote();

    if( count === colors.length - 1){
        count = 0
    } else {
        count++
    }

}

button.addEventListener("click", changeColor)
  setInterval(() =>{
    changeColor() 
    getQuote();
  }, 8000)