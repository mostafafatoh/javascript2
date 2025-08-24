// video 57 58
// console.log(typeof console.log)

// function sayehello(username,age){
// if(age<20){
//     console.log(`app is not avilable to you `)
// }else{
//     console.log(`hi ${username} your age ${age}`)
// }
// }

// sayehello("salah",23);
// sayehello("sayed",22);
// sayehello("said",18);

// function genrateyears(start,end,exclude){
// for(let i=start;i<=end;i++){
//     if(i===exclude){
//         continue;
//     }else{
//     console.log(i)
//     }
// }

// }

// genrateyears(2001,2023,2019)

// 59 video
// function calc(num1,num2){
// return num1+num2
// }
// let result=calc(4,5)
// console.log(result+100)

// function genrat(start,end){
// for(let i=start;i<end;i++){
//     if(i===15){
//         return `interruptting`;
//     }
//     console.log(i)
// }
// }
// genrat(10,20)

//function sayehello(username="un",age="un"){
// if(age===undefined){
//     age="un";
// // }
// age=age||"un"
// console.log(`hi ${userName} your age is ${age}`)

//}
//sayhello("sasa",24)

// function calc(...numbers){
// //   console.log(Array.isArray(numbers))
// let result=0
// for(let i=0;i<numbers.length;i++){
//     //console.log(numbers[i])

// result+=numbers[i]
// }
// return `final result is${result}`;
// }
// console.log(calc(22,23,11,20))
  

// function showinfo(us="un",age="un",rt=0,show="yes",...sk){
// document.write(`<div>`)
// document.write(`<h2>welcom ${us}</h2>`)
// document.write(`<p>age: ${age}<p>`);
// document.write(`<p>hour rate:$${rt}</p>`)
// if(show==="yes"){
// if(sk.length>0){
// document.write(`<p>skills: ${sk.join(" | ")}<p>`)
// }else{
//     document.write(`no skills`)
// }
//     }else{
// if(sk.length===0){
//     document.write(`no skills `)
// }else{
//         document.write(`<p>skills is hidden<p>`)
// }
//     }

// document.write(`</div>`)

// }

// showinfo("sasa",24,20,"no","html")
// function showdetials(a,b,c){
//     typeof a==="string"&&typeof b==="number"&&typeof c==="boolean"&&c===true?console.log(`hi ${a} your age is ${b}, you are avialable to hire`):typeof a==="boolean"&&a===true&&typeof b==="string"&&typeof c==="number"?console.log(`hi ${b} your age is ${c}, you are avialable to hire`):typeof a==="number"&&typeof b==="boolean"&&b===true&&c==="string"?console.log(`hi ${c} your age is ${a}, you are avialable to hire`):typeof a==="boolean"&&a===false&&b==="string"&&typeof c==="number"?console.log(`hi ${b} your age is ${c}, you are avialable to hire`):console.log("un")
// }

// showdetials(22,"ali",true)
//video 64

// let calc=function (num1,num2){
//     return num1+num2
// }

// function sayehello(){
//     console.log("hello sasa")
// }

// console.log(calc(12,12));
// document.getElementById("show").onclick=sayehello;

// setTimeout(function(){
//     console.log("good")
// },2000);

//video 65
// //exm1
// function saymessage(Fname,Lname){

//     let message=`Hello`;
// function conact(){
//     message=`${message} ${Fname} ${Lname}`

// }
// return message;

// }
// console.log(saymessage("ali","ahmed"))



//exm 2
// function saymessage(Fname,Lname){

//     let message=`Hello`;
// function conact(){
//     return `${message} ${Fname} ${Lname}`

// }
// return conact();
//}

//console.log(saymessage("ali","ahmed"))

//exm 3
// function saymessage(Fname,Lname){

//     let message=`Hello`;

//     function conact(){
    
//     function getfname(){
//      return `${Fname} ${Lname}`
//     }
    
//         return `${message} ${getfname()}`

// }
// return conact();

// }
// console.log(saymessage("ali","ahmed"))


// video 66 (arrow function)

// let print=function (){
//     return 10
// }
// console.log(print())

// let print= () => 10;


// let print=function (num1){
//     return num1
// }


// console.log(print(100))


// let print=num1=>
// num1

// let print=function (num1,num2){
//     return num1+num2
// }

// console.log(print(100,50))


// let print=(num1,num2)=>
// num1+num2

// console.log(print(100,50))

// video 67 (scope)

// var a = 1;
// let b = 2;

// console.log(`from global 1${a}`)
// console.log(`from global 2${b}`)

// function showtext(){    
// var a = 10;
// let b = 20;
// console.log(`function - from local ${a}`)
// console.log(`function - from local ${b}`)
// }
// showtext();

//video 68 (scope block)--[if, switch , for]

// var x=10;

// if(10===10){
//     var x=50;
    
// }
// console.log(x)//50


// var x=10;

// if(10===10){
// //let x=50;
// console.log(`from local ${x}`)//50    

// }
// console.log(`from global ${x}`)//10

//video 69 (lexical scope)


// function parent(){
//     let a = 1;
//     function child(){
//         console.log(`from child ${a}`);
//         function grand(){
//         let b = 12;
//         console.log(`from grand ${a}`)
//         console.log(`from grand ${b}`)
//     }
//     grand()
//     }

//     child()
// }
// parent();



// let names= function(...names){

//     return `string [${names.join("],[")}] => Done !`
// }
// console.log(names("osama","mohame","ali","ibrahim"))

// let names=(...names) =>
//  `string [${names.join("],[")}] => Done !`

// console.log(names("osama","mohame","ali","ibrahim"))

// let numbers=[20, 50, 10, 60]

// let calc =(one, two, ...nums)=>
//     one+two+nums[0]

//     console.log(calc(10,numbers[2],numbers[3]))
// let numbers=[20, 50, 10, 60]   

// let calc=function (one, two, ...nums){
// return one+two+nums[0]
// }
// console.log(calc(10,numbers[2],numbers[3]))

// video 71 (higher order function)

 let mynums=[1,2,3,4,5,6]

// let newarry=[]
// for(let i=0;i<mynums.length;i++){
//      newarry.push(mynums[i]+mynums[i])
// }
// console.log(newarry)

//same idea with map
// let add=mynums.map((ele,index,arr)=>ele+ele)

// console.log(`element is => ${ele}`)
// console.log(`index is =>${index}`)
// console.log(`array is =>${arr}`)
// console.log(`this is =>${this}`)

// console.log(add)
// function add(ele){
//     return ele + ele
// }

// let sum=mynums.map((add))

// console.log(sum)


// video 72 (heigh order function map)
// let swappingcases="elZERo";
// let inverteNumbers=[1,-10,-20,15,100,-30];
// let ignoreBooleans="Elz123er4o"

// let swap=swappingcases.split("").map(function(ele){
// return ele===ele.toLowerCase()?ele.toUpperCase():ele.toLowerCase()
// },).join("")
// console.log(swap)

//arrow function
// let swap=swappingcases.split("").map((ele)=> ele===ele.toLowerCase()?ele.toUpperCase():ele.toLowerCase()
// ).join("")
// console.log(swap)


// let inv=inverteNumbers.map(function(ele){
// return -ele
// })
// console.log(inv)

//arrow function

// let inv=inverteNumbers.map((ele)=> -ele)
// console.log(inv)


// let ign=ignoreBooleans.split("").map(function(ele){
// return isNaN(parseInt(ele))?ele:""
// }).join("")
// console.log(ign)

//arrow function
// let ign=ignoreBooleans.split("").map((ele)=> isNaN(parseInt(ele))?ele:""
// ).join("")
// console.log(ign)

// video 73(higher order function filter)
// let friends=["Ahmed","Sameh","Sayed","Asmaa","Amgad","Israa"]

// let numbers=[11,20,2,5,17,10]


// let filter1=numbers.filter(function(ele){
//     return ele%2===0
// })
// console.log(filter1)



// let filter1=friends.filter(function(ele){
//     return ele.startsWith("A")
// })
// console.log(filter1)

// test Map

// let addmap=numbers.map(function(ele){
//     return ele +ele
// })
// console.log(addmap)
// let addfilter=numbers.filter(function(ele){
//     return ele+ele
// })
// console.log(addfilter)

//video 74(higher order function practice)
// let sentence="I love foood code playing too much";

// let filter2=sentence.split(" ").filter(function(ele){
//     return ele.length<=4
// }).join(" ")
// console.log(filter2)

// let ignoreBooleans="Elz123er4o"

// let ign=ignoreBooleans.split("").filter(function(ele){
// return isNaN(parseInt(ele))
// }).join("")
// console.log(ign)

// let mix="A13BS2ZX"

// let sum=mix.split("").filter(function(ele){
// return !isNaN(parseInt(ele))
// }).map(function(ele){
//     return ele*ele;
// }).join("")
// console.log(sum)

// let nums=[10,20,15,30]

// let sum=nums.reduce(function(acc,current,index,arr){
//     console.log(`accumleter is =>${acc}`)
//     console.log(`current is =>${current}`)
//     console.log(`index is =>${index}`)
//     console.log(`array is =>${arr}`)
// return acc+current;


// },5)
// console.log(sum)

// video 76 (higher order function )
// let theBiggest=["Bla","propaganda","Other","AAA","Battery","Test","propaganda_two"];
// let removechars=["E","@","@","L","Z","@","@","E","R","@","O"] 

// output biger word from thebiggest   
// let bigc=theBiggest.reduce(function(acc,current){
// return acc.length>current.length?acc:current     // use length of acc and current parameter to get bigest word 
// })
// console.log(bigc)


// output ELZERO by filter and reduce بدل join 
// let chars= removechars.filter(function(ele){
//     return ele!=="@"
// }).reduce(function(acc,current){ // use reduce after filter array to make him string can i use join but i use reduce in solution
//     return `${acc}${current}` 
// })
// console.log(chars)

// video 77 (foreach )

// let allis=document.querySelectorAll("ul li")
// let alldiv=document.querySelectorAll(".content div ")
// allis.forEach(function(ele){
//     ele.onclick = (function(){
//         allis.forEach(function(ele){
//             ele.classList.remove("active")
//         })
//         this.classList.add("active")
//     alldiv.forEach(function(ele){
// ele.style.display="none"
//     })
    
//     })
// })

// //console.log(allis)

// let mystring="1,2,3,EE,l,z,e,r,o,_,w,e,b,_,S,c,h,o,o,l,2,0,Z"
// let soulition=mystring.split("").filter(function(ele){
// return isNaN(parseInt(ele))
// }).map(function(ele){
//     return ele===","?"":ele==="_"?" ":ele
// }).reduce(function(acc,current){
//     return acc+current
// })
// console.log(soulition.slice(1,length-1))

//تكليف 70 الي78
//1
// let mix = [1, 2, 3, "E", 4, "l", "z", "e", "r", 5, "o"];
// let ele=mix.map(function(ele){
//     return isNaN(parseInt(ele))?ele:""
// }).reduce(function(acc,current){
//     return acc+current
// })
// console.log(ele)
// Elzero

// 2
// let myString = "EElllzzzzzzzeroo";
// let ele=myString.split("").filter(function(ele){
// return ele
// }).map(function(ele,index){
// return  ele=== myString[index+1]?"":ele
// }).reduce(function(acc,current){
// return acc+current
// })
// console.log(ele)
// // Elzero

// //3
// let myArray = ["E", "l", "z", ["e", "r"], "o"];
// let ele=myArray.reduce(function(acc,current){
// return acc+current
// }).split("").map(function(ele){
// return ele===","?"":ele
// }).join("")
// console.log(ele)// Elzero

// //4
// let numsAndStrings = [1, 10, -10, -20, 5, "A", 3, "B", "C"];

// let nums=numsAndStrings.filter(function(ele){
// return !isNaN(parseInt(ele))
// }).map(function(ele){
//     return -ele
// })
// console.log(nums)
// // [-1, -10, 10, 20, -5, -3]


// 79 85
//1
// // Create Your Object Here
// let member={
//     name:"Elzero",
//     age:38,
//     country:"Egypt",
//     fullDetails:function(){
//         return `My Name Is ${this.name}, My Age Is ${this.age}, I Live in ${this.country}`
//     }

// }


// console.log(member.name); // Elzero
// console.log(member.age); // 38
// console.log(member.country); // Egypt
// console.log(member.fullDetails());
// My Name Is Elzero, My Age Is 38, I Live in Egypt

//2
// Method One
// Create Your Object Here
// let objMethodOne={
//     property:"Method One"
// }
// console.log(objMethodOne.property); // "Method One"

// // Method Two
// // Create Your Object Here
// let objMethodTwo=new Object({
//     property:"Method Two"
// })

// console.log(objMethodTwo.property); // "Method Two"

// // Method Three
// // Create Your Object Here
// let objMethodThree=Object.create(objMethodOne)
// objMethodThree.property="Method three"
// console.log(objMethodThree.property); // "Method Three"

// // Method Four
// // Create Your Object Here
// let objMethodFour=Object.assign({},objMethodTwo)
// objMethodFour.property="Method Four"
// console.log(objMethodFour.property); // "Method Four"

// //3
// let a = 1;

// let threeNums = {
//   b: 2,
//   c: 3,
//   d: 4,
// };

// let twoNums = {
//   e: 5,
//   f: 6,
// };

// // Create Your Object Here in One Line
// let finalObject=Object.assign(threeNums,twoNums)
// finalObject.a=a
// console.log(finalObject.d);

/*
  a: 1
  b: 2
  c: 3
  d: 4
  e: 5
  f: 6
*/

// The Object To Work With
// let myFavGames = {
//   "Trinity Universe": {
//     publisher: "NIS America",
//     price: 40,
//   },
//   "Titan Quest": {
//     publisher: "THQ",
//     bestThree: {
//       one: "Immortal Throne",
//       two: "Ragnarök",
//       three: "Atlantis",
//     },
//     price: 50,
//   },
//   YS: {
//     publisher: "Falcom",
//     bestThree: {
//       one: "Oath in Felghana",
//       two: "Ark Of Napishtim",
//       three: "origin",
//     },
//     price: 40,
//   },
// };

// // Code One => How To Get Object Length ?
// let objectLength =Object.keys(myFavGames).length;
// let keys=Object.keys(myFavGames)
// let value=Object.values(myFavGames)
// for (let i = 0; i < objectLength; i++) {
//    console.log(`The Game Name Is ${keys[i]}`);
//   console.log(`The Publisher Is ${value[i].publisher}}`);
//    console.log(`The Price Is ${value[i].price}`);

//   // Check If Nested Object Has Property (bestThree)
//   if (Object.hasOwn(myFavGames[keys[i]],"bestThree")) {
//     console.log("- Game Has Releases");
//     console.log(`First => ${myFavGames[keys[i]]["bestThree"]["one"]}`);
//     console.log(`Second => ${myFavGames[keys[i]]["bestThree"]["two"]}`);
//     console.log(`Third => ${myFavGames[keys[i]]["bestThree"]["three"]}`);
//   }
//   console.log("#".repeat(20));
// }

// Ouput

// "The Game Name Is Trinity Universe"
// "The Publisher Is NIS America"
// "The Price Is 40"
// "####################"
// "The Game Name Is Titan Quest"
// "The Publisher Is THQ"
// "The Price Is 50"
// "- Game Has Releases"
// "First => Immortal Throne"
// "Second => Ragnarök"
// "Third => Atlantis"
// "####################"
// "The Game Name Is YS"
// "The Publisher Is Falcom"
// "The Price Is 40"
// "- Game Has Releases"
// "First => Oath in Felghana"
// "Second => Ark Of Napishtim"
// "Third => origin"
// "####################"

// export default function (a,b,c){
// return a+b+c
// }