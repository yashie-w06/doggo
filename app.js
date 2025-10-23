

// creating html tags 

let btn = document.querySelector("button");



let content = document.createElement("div");
content.classList.add("content");

let breed = document.createElement("h2");
breed.classList.add("bread");

let discpt = document.createElement("div");
discpt.classList.add("discpt");

let life = document.createElement("div");
let maxLife = document.createElement("div");
maxLife.style.backgroundColor = "#ffd6a5";
let minLife = document.createElement("div");
minLife.style.backgroundColor = "#ffd6a5";
life.append(maxLife,minLife);
life.classList.add("life");

let maleWgt = document.createElement("div");
let maxWgtM = document.createElement("div");
maxWgtM.style.backgroundColor = "#ffd6a5";
let minWgtM = document.createElement("div");
minWgtM.style.backgroundColor = "#ffd6a5";
life.append(maxWgtM,minWgtM);
maleWgt.classList.add("mwgt");

let femaleWgt = document.createElement("div");
let maxWgtF = document.createElement("div");
maxWgtF.style.backgroundColor = "#ffd6a5";
let minWgtF = document.createElement("div");
minWgtF.style.backgroundColor = "#ffd6a5";
life.append(maxWgtF,minWgtF);
femaleWgt.classList.add("fwgt");

let allegy = document.createElement("div");
allegy.classList.add("allergy")




let url = "https://dogapi.dog/api/v2/breeds";



async function doggo(e) {

  try {
    let data = await fetch(url);
    let  dataJ = await data.json();

    let randomDogo = Math.floor(Math.random()*dataJ.data.length)+1; 
    console.log(dataJ.data[randomDogo]);


    
    // console.log(dataJ.data[randomDogo].attributes.name);
    breed.textContent = dataJ.data[randomDogo].attributes.name;


    // console.log(dataJ.data[randomDogo].attributes.description);
    discpt.textContent = dataJ.data[randomDogo].attributes.description;

      
    // console.log(`Max Life(in  Years) ${dataJ.data[randomDogo].attributes.life.max}`);
    // console.log(`Min Life(in Years) ${dataJ.data[randomDogo].attributes.life.min} `);
    maxLife.textContent = `Max Life(in  Years) ${dataJ.data[randomDogo].attributes.life.max}`;
    minLife.textContent = `Min Life(in Years) ${dataJ.data[randomDogo].attributes.life.min} `;

    // console.log(`Max Weight of Male(Kg) ${dataJ.data[randomDogo].attributes.male_weight.max}`);
    // console.log(`Min Weight of Male(Kg) ${dataJ.data[randomDogo].attributes.male_weight.min}`);
    maxWgtM.textContent = `Max Weight of Male(Kg) ${dataJ.data[randomDogo].attributes.male_weight.max}`;
    minWgtM.textContent = `Min Weight of Male(Kg) ${dataJ.data[randomDogo].attributes.male_weight.min}`;



    // console.log(`Max Weight of Female(Kg) ${dataJ.data[randomDogo].attributes.female_weight.max}`);
    // console.log(`Min Weight of Female(Kg) ${dataJ.data[randomDogo].attributes.female_weight.min}`);
    maxWgtF.textContent = `Max Weight of Female(Kg) ${dataJ.data[randomDogo].attributes.female_weight.max}`;
    minWgtF.textContent = `Min Weight of Female(Kg) ${dataJ.data[randomDogo].attributes.female_weight.min}`;

    if (dataJ.data[randomDogo].attributes.hypoallergenic === true) {
      // console.log("Risky of hypoallergy? Sadly Yes");
      allegy.textContent = "Risky of hypoallergy? Sadly Yes";

    }
    else {
      // console.log("Risky of hypoallergy? Hopefully Noooo ")
      allegy.textContent = "Risky of hypoallergy? Hopefully Noooo"
    }

    content.append(breed,discpt,life,maleWgt,femaleWgt,allegy);
    document.body.appendChild(content);


  } catch (err) {

    throw "opppss an error occur"

  }
  
}


btn.addEventListener("click",()=>{

  doggo();
})






















































































