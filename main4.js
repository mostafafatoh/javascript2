// function getDetails(zName, zAge, zCountry) {
// function namePattern(zName) {
// let names=zName.split(" ")
//     return `${names[0]} ${names[1].charAt(0).toUpperCase()}`
// }
// function ageWithMessage(zAge) {
// return `your age is ${parseInt(zAge)}`
//   }
//   function countryTwoLetters(zCountry) {
//     return `you live in ${zCountry.slice(0,2).toUpperCase()}`
//   }
//   function fullDetails() {
// return `hello ${namePattern(zName)}, ${ageWithMessage(zAge)}, ${countryTwoLetters(zCountry)} `
// }

//   return fullDetails(); 
// }

// console.log(getDetails("Osama Mohamed", "38 Is My Age", "Egypt"));
// // Hello Osama M., Your Age Is 38, You Live In EG

// console.log(getDetails("Ahmed ali", "32 Is The Age", "Syria"));
// // Hello Ahmed A., Your Age Is 32, You Live In SY


// // 2
// let itsMe= _ =>  `Iam A Normal Function`;


// console.log(itsMe()); // Iam A Normal Function

// let urlCreate=  (protocol, web, tld) => 
//  `${protocol}://www.${web}.${tld}`


// console.log(urlCreate("https", "elzero", "org")); // https://www.elzero.org


// let checker= zName=> (status)=> (salary)=> 
//        status === "Available" ? `${zName}, My Salary Is ${salary}` : `Iam Not Avaialble`;
   
  

// console.log(checker("osama")("Available")(4000))
// console.log(checker("Ahmed")("Not Available")(4000))



// function specialMix(...data) {
//   let sum = 0;
//   let foundNumber = false;

//   for (let i = 0; i < data.length; i++) {
//     let num = parseInt(data[i]);

//     if (!isNaN(num)) {
//       sum += num;
//       foundNumber = true;
//     }
//   }

//   return foundNumber ? sum : "All Is Strings";
// }

// console.log(specialMix(10, 20, 30)); // 60
// console.log(specialMix("10Test", "Testing", "20Cool")); // 30
// console.log(specialMix("Testing", "10Testing", "40Cool")); // 50
// console.log(specialMix("Test", "Cool", "Test")); // All Is Strings

// function specialMix(...data){
//     let sum=0
//     for(let i=0;i<data.length;i++){
// let num=parseInt(data[i])
//         if(!isNaN(num)){
//     sum+=num;
// }

//     }
//     return sum===0?"All Is Strings":sum
// }
// console.log(specialMix(10, 20, 30)); // 60
// console.log(specialMix("10Test", "Testing", "20Cool")); // 30
// console.log(specialMix("Testing", "10Testing", "40Cool")); // 50
// console.log(specialMix("Test", "Cool", "Test")); // All Is Strings

// 115:122
// //1 
// let myNumbers = [1, 2, 3, 4, 5];

// // Write Your Destructuring Assignment Here
// let [a,,,,e]=myNumbers
// console.log(a * e); // 5

// //2
//  let mySkills = ["HTML", "CSS", "JavaScript", ["PHP", "Python", ["Django", "Laravel"]]];

// // Write Your Destructuring Assignment Here
// let [a,b,c,[d,e,[f,g]]]=mySkills

// console.log(`My Skills: ${a}, ${b}, ${c}, ${d}, ${e}, ${f}, ${g}`);

// My Skills: HTML, CSS, JavaScript, PHP, Python, Django, Laravel

// //3
// let arr1 = ["Ahmed", "Sameh", "Sayed"];
// let arr2 = ["Mohamed", "Gamal", "Amir"];
// let arr3 = ["Haytham", "Shady", "Mahmoud"];

// // Play With Arrays To Prepare For Destructuring
// // Write Your Destructuring Assignment Here
// let [,a,b]=arr3
// let[c]=arr1
// console.log(`My Best Friends: ${a}, ${b}, ${c}`);

// My Best Friends: Shady, Mahmoud, Ahmed

// //4
// const member = {
//   age: 30,
//   working: false,
//   country: "Egypt",
//   hobbies: ["Reading", "Swimming", "Programming"],
// };

// // Write Your Destructuring Assignment Here
// const{age:a,working:w,country:c,hobbies:[h1,,h3]}=member
// console.log(`My Age Is ${a} And Iam ${w ? "" : "Not"} Working`);
// // My Age Is 30 And Iam Not Working

// console.log(`I Live in ${c}`);
// // I Live in Egypt

// console.log(`My Hobbies: ${h1} And ${h3}`);
// // My Hobbies: Reading And Programming

// //5
// const game = {
//   title: "YS",
//   developer: "Falcom",
//   releases: {
//     "Oath In Felghana": ["USA", "Japan"],
//     "Ark Of Napishtim": {
//       US: "20 USD",
//       JAP: "10 USD",
//     },
//     Origin: "30 USD",
//   },
// };

// // Write Your Destructuring Assignment/s Here
// let keys=Object.keys(game.releases)
// let valuse=Object.values(game.releases)
// let [s,b,c]=valuse
// let {title:t,developer:d}=game
// let [u,j]=s
// let [o,a]=keys
// let {US:u_price,JAP:j_price}=b 
// let [or]=[c]
// console.log(`My Favourite Games Style Is ${t} Style`);
// // My Favourite Games Style Is YS Style

// console.log(`And I Love ${d} Games`);
// // And I Love Falcom Games

// console.log(`My Best Release Is ${o} It Released in ${u} & ${j}`);
// // My Best Release Is Oath In Felghana It Released in USA & Japan

// console.log(`Although I Love ${a}`);
// // Although I Love Ark Of Napishtim

// console.log(`${a} Price in USA Is ${u_price}`);
// // Ark Of Napishtim Price in USA Is 20 USD

// console.log(`${a} Price in Japan Is ${j_price}`);
// // Ark Of Napishtim Price in Japan Is 10 USD

// console.log(`Origin Price Is ${or}`);
// // Origin Price Is 30 USD

// 123 to133

//1
// Needed Output
// let setofnumbers=new Set().add(10)
// setofnumbers.add(20).add(setofnumbers.size)
// console.log(setofnumbers)
// let iterator=setofnumbers.keys()
// let [,,a]=iterator
// console.log(a)
//Set(3) {10, 20, 2}
//2


// //2
//let myFriends = ["Osama", "Ahmed", "Sayed", "Sayed", "Mahmoud", "Osama"];
//let frien=new Set(myFriends.sort())
//console.log(frien)
//Needed Output
//(4) ['Ahmed', 'Mahmoud', 'Osama', 'Sayed']

//3

// let myInfo = {
//   username: "Osama",
//   role: "Admin",
//   country: "Egypt",
// };
// let keys=Object.keys(myInfo)
// let valuse=Object.values(myInfo)
// let [a,b,c]=keys
// let [q,w,e]=valuse
// let map=new Map([[a,q],[b,w],[c,e]])
// console.log(map)
// console.log(map.size)
// console.log(map.has("role"))
// Needed Output
//Map(3) {'username' => 'Osama', 'role' => 'Admin', 'country' => 'Egypt'}
//3
//true


//4
// let theNumber = 100020003000;
// let newset=+[...new Set(theNumber.toString())].filter(Boolean).join('')
// console.log(newset)
// Needed Output
//123


//5
// let theName = "Elzero";
// console.log(theName.split(""))
// console.log([...theName])
// console.log(Array.from(theName))
// let set=new Set(theName)
// console.log(set)
// let keys=Object.values(set)
// console.log(keys)
// Needed Output
//['E', 'l', 'z', 'e', 'r', 'o']

//6



// //7
// let numsOne = [1, 2, 3];
// let numsTwo = [4, 5, 6];
// let allnum=([...numsOne,...numsTwo])
// console.log(allnum)
// Needed Output
//[1, 2, 3, 4, 5, 6]


//video 134 146
//1
// let ip = "2001:db8:3333:4444:5555:6666:7777:8888";
// let reip=/([\d:\w+]+)/ig
// console.log(ip.match(reip))


//2
// let specialNames = "Os10O OsO Os100O Osa100O Os1000 Os100m";
// let resp1=/Os\d*O/ig
// console.log(specialNames.match(resp1))
// Output
// ['Os10O', 'OsO', 'Os100O']

// //3
// let phone = "+(995)-123 (4567)";
// let reph=/\+\(\d{3}\)-\d{3}\s\(\d{4}\)/ig
// console.log(phone.match(reph))

//4
//let re = /https?:\/\/(?:[-\w]+\.)?([-\w]+)\.\w+(?:\.\w+)?\/?.*/i;
//https? (its https or http protocal we use ? for letter s )
//:(sympol )
//\/\/(use backslash because slash character make line comment)
//?(its charcter for zero or one)
//[](class range - charcter in range \w charcter use to letter )
//+[charcter to one or more the thing ]
//\.[to can use dot as charcter in regular]
//*[to zero or more chaecter digit or any thing]

//5

// let date1 = "25/10/1982";
// let date2 = "25 - 10 - 1982";
// let date3 = "25 10 1982";
// let date4 = "25 10 82";

// let re = /\d+([\s\/\-\d]+)\d+/g

// console.log(date1.match(re)); // "25/10/1982"
// console.log(date2.match(re)); // "25 - 10 - 1982"
// console.log(date3.match(re)); // "25 10 1982"
// console.log(date4.match(re)); // "25 10 82"


//147 to 158
// //1
// class car{
//  constructor(name, model, price) {
//   this.n = name;
//   this.m = model;
//   this.p = price;
// }
// run(){
//     return `car is running now`;
// }
// stop(){
//     return `car is stopped`
// }
// }

// class car2 extends car{
//     constructor(name,model,price,color){
//         super(name,model,price);
//         this.c=color;
//     }
// }

// class car3 extends car2{
//     constructor(name,model,price,color){
// super(name,model,price,color)
//     }
// }

// let car1=new car("MG",2022,420000)
// console.log(`car One Name Is ${car1.n} And Model Is ${car1.m} And Price Is ${car1.p}`)
// console.log(car1.run())
// Needed Output

//"Car One Name Is MG And Model Is 2022 And Price Is 420000"
//"Car Is Running Now" 


// //2
// class Phone {
//   constructor(name, serial, price) {
//     this.name = name;
//     this.serial = serial;
//     this.price = price;
//   }
// }

// // Write Tablet Class Here
// class Tablet extends Phone{
//     constructor(name,serial,price,size){
//         super(name,serial,price)
//         this.s=size||"unknown"
//     }
//     fullDetails(){
// return `${this.name} serial is ${this.serial} And Size Is ${this.s}`
//     }
// }


// let TabletOne = new Tablet("iPad", 100200300, 1500, 12.9);
// let TabletTwo = new Tablet("Nokia", 350450650, 800, 10.5);
// let TabletThree = new Tablet("LG", 250450650, 650);

// console.log(`${TabletOne.fullDetails()}`);
// // iPad Serial is 100200300 And Size Is 12.9

// console.log(`${TabletTwo.fullDetails()}`);
// // Nokia Serial is 350450650 And Size Is 10.5

// console.log(`${TabletThree.fullDetails()}`);
// // LG Serial is 250450650 And Size Is Unknown


//3
// // Edit The Class
// class User {
//  #c;
//     constructor(username, card) {
//     this.u = username;
//     this.#c=parseInt(card)
//     this.#c=card.replace(/\d{4}/,"-")
// }
//   get showData(){

//     return `Hello ${this.u} Your credit Card Number Is ${this.#c}`
//   }
// }


// // Do Not Edit Anything Below

// let userOne = new User("Osama", "1234-5678-1234-5678");
// let userTwo = new User("Ahmed", "1234567812345678");
// let userThree = new User("Ghareeb", 1234567812345678);

// console.log(userOne.showData);
// // Hello Osama Your Credit Card Number Is 1234-5678-1234-5678

// console.log(userTwo.showData);
// // Hello Ahmed Your Credit Card Number Is 1234-5678-1234-5678

// console.log(userThree.showData);
// // Hello Ghareeb Your Credit Card Number Is 1234-5678-1234-5678

// console.log(userOne.c); // Prevent Accessing To Card Property Here
// // Undefined




//4

// Write Your Code Here
// String.prototype.addLove=function(val){
//     return `I love ${this} web school`
// }

// // Do Not Edit Below
// let myStr = "Elzero";
// console.log(myStr.addLove()); // I Love Elzero Web School

//5
// const myObj = {
//   username: "Elzero",
//   id: 100,
//   score: 1000,
//   country: "Egypt",
// };

// Write Your Code Here

// Object.defineProperty(myObj,'score',{
//     writable:false,
//     enumerable:true,
//     configurable:true,
// })
// Object.defineProperty(myObj,'id',{
//     writable:true,
//     enumerable:false,
//     configurable:true,
// })
// Object.defineProperty(myObj,'country',{
//     configurable:true,
// })
// delete myObj.country

// myObj.score = 500;

// for (let prop in myObj) {
//   console.log(`${prop} => ${myObj[prop]}`);
// }

// console.log(myObj);

// Needed Output

// "username => Elzero"
// "score => 1000"
// {username: 'Elzero', score: 1000, id: 100}



//video 167
// import{a,b,exp as e}from "./main3.js"

// console.log(a)
// console.log(b)
// console.log(e())


// //video 168
// import ss,{a,b,E} from "./main3.js" 
// console.log(a);
// console.log(b);
// console.log(E());
// console.log(ss())

// import * as all from "./main3.js"
// console.log(all)
// console.log(all.E())
// console.log(all.a)
// console.log(all.b)
// console.log(all.default())



//video 159 to 168

//1
// let datenow=new Date()
// let birthdate=new Date("feb 28,2001")
// let myold=datenow-birthdate
// console.log(myold)
// console.log(`myold by second ${myold/1000}`)
// console.log(`myold by minute ${myold/1000/60}`)
// console.log(`myold by hours ${myold/1000/60/60}`)
// console.log(`myold by days ${myold/1000/60/60/24}`)
// console.log(`myold by month ${myold/1000/60/60/24/30}`)
// console.log(`myold by years ${myold/1000/60/60/24/365}`)

// Needed Output
//  'myold by second 771778282.17'
//  'myold by minute 12862971.3695'
//  'myold by hours 214382.85615833334'
//  'myold by days 8932.619006597222'
//  'myold by month 297.75396688657406'
//  'myold by years 24.47292878519787'


// //2
// let date=new Date()
// date.setTime(0)
// date.setFullYear(1980)
// date.setHours(0,0,1)
// console.log(date)

// Needed Output
//"Tue Jan 01 1980 00:00:01 GMT+0200 (Eastern European Standard Time)"



//3
// let datenow=new Date()
// datenow.setDate(0)
// console.log(`${datenow}`)
// let day=new Date()
// day.getDate(0)
// console.log(`Previous Month Is ${datenow.getMonth()} And Last day Is ${day}`)

// Needed Output

// "Sat Apr 30 2022 18:13:20 GMT+0200 (Eastern European Standard Time)"
// "Previous Month Is April And Last Day Is 30"


//4

// let birthdate=new Date("feb 28,2001")
// console.log(birthdate)
// let birthdate2=new Date("2001-02-28t00:00:00Z")
// birthdate2.setHours(0,0,0)
// console.log(birthdate2)
// let birthdate3=new Date()
// birthdate3.setTime(0)
// birthdate3.setFullYear(2001,1,28)
// birthdate3.setHours(0,0,0)
// console.log(birthdate3)

// Needed Output

// "Mon Oct 25 1982 00:00:00 GMT+0200 (Eastern European Standard Time)"
// "Mon Oct 25 1982 00:00:00 GMT+0200 (Eastern European Standard Time)"
// "Mon Oct 25 1982 00:00:00 GMT+0200 (Eastern European Standard Time)"


// //5
// const start=performance.now()
// for(let i=0;i<100000;i++){
//     console.log(i);
// };
// const end=performance.now()
// console.log(`loop took ${end-start} milliseconds`)


// Needed Output

//"Loop Took 1921 Milliseconds."


//6
//Write Your Generator Function Here
// function* gen(){
//     let count=0;
//     let count2=14;
//     while(true){
//         yield ++count2;
//         count2+=count+140;
//         count+=200;
//     }
// }

// let generator = gen();

// console.log(generator.next()); // {value: 14, done: false}
// console.log(generator.next()); // {value: 154, done: false}
// console.log(generator.next()); // {value: 494, done: false}
// console.log(generator.next()); // {value: 1034, done: false}
// console.log(generator.next()); // {value: 1774, done: false}
// console.log(generator.next()); // {value: 2714, done: false}
// console.log(generator.next()); // {value: 3854, done: false}
// console.log(generator.next()); // {value: 5194, done: false}
// console.log(generator.next()); // {value: 6734, done: false}
// console.log(generator.next()); // {value: 6734, done: false}
// console.log(generator.next()); // {value: 6734, done: false}




//7

// function* genNumbers() {
//   yield* [1, 2, 2, 2, 3, 4, 5]
// }
// function* genLetters() {
//   yield* ["A", "B", "B", "B", "C", "D"]
  
// }
// // Write Your Generator Function Here
// function* genAll(){
//     yield* new Set (genNumbers()); 
//     yield* new Set (genLetters());
// }

// let generator = genAll()

// console.log(generator.next()); // {value: 1, done: false}
// console.log(generator.next()); // {value: 2, done: false}
// console.log(generator.next()); // {value: 3, done: false}
// console.log(generator.next()); // {value: 4, done: false}
// console.log(generator.next()); // {value: 5, done: false}
// console.log(generator.next()); // {value: "A", done: false}
// console.log(generator.next()); // {value: "B", done: false}
// console.log(generator.next()); // {value: "C", done: false}
// console.log(generator.next()); // {value: "D", done: false}


//8
// main.js File
// import * as modOne from "./main3.js";
// import calc,{} from "./main2.js";
// console.log(calc(modOne.numOne, modOne.numTwo, modOne.numThree)); // 60


//video 169 to 178
// let req=new XMLHttpRequest()
// req.open("Get","artical.json")
// req.send()

// req.onreadystatechange=function(){
    
//     if(this.readyState===4&&this.status===200){
//         console.log(this.responseText)
//
// setTimeout(()=>
// console.log("Data loaded")
// ,1000)     
//}

// }

// req.onreadystatechange=function(){
    
//     if(this.readyState===4&&this.status===200){
// let maindata=JSON.parse(this.responseText)
// for(let i=1;i< maindata.length;i++){
//     maindata[i].section="all"

// }
// console.log(maindata)
// let Updatedata=JSON.stringify(maindata)
// console.log(Updatedata)

//     }
// }



// let githubjson=JSON.stringify("https://github.com/Moustafafattouh?tab=repositories")
// console.log(githubjson)



//179 to 187
// function data(api){
// return new Promise((ree,rejj)=>{
//     let req=new XMLHttpRequest()
//     req.onload=function (){
//         if(this.status===200&&this.readyState===4){
//             ree(JSON.parse(this.responseText))
//         }else{
//             rejj(Error("error"))
//         }
//     }
//     req.open("Get",api);
//     req.send()
// })
// }
// data("file.json").then((ree)=>{
//     return ree;
// }).then((ree)=>{ree.length=5
// return ree}).then((ree)=>{
//    for(let i=0;i<ree.length;i++){
//     let div=document.createElement("div");
//     div

//     let title=document.createElement("h3");
//     let titletext=document.createTextNode(ree[i].title)
// title.appendChild(titletext);

//     let description=document.createElement("p");
//     let desc=document.createTextNode(ree[i].description)
// description.appendChild(desc);
// div.appendChild(title)
// div.appendChild(description)
// document.body.appendChild(div)
// }
// }).catch((rejj)=>{
//     console.log(rejj)
// })


  

// async function fetdata() {
// try{
//     let mydata=await fetch("file.json")
//     let Data=await mydata.json()
//     Data.length=5;
//  for(let i=0;i<Data.length;i++){
//     let div=document.createElement("div");

//     let title=document.createElement("h3");
//     let titletext=document.createTextNode(Data[i].title)
// title.appendChild(titletext);

//     let description=document.createElement("p");
//     let desc=document.createTextNode(Data[i].description)
// description.appendChild(desc);
// div.appendChild(title)
// div.appendChild(description)
// document.body.appendChild(div)
// }
// }catch(error){
// console.log("nodata")
// }
// }

// fetdata();
