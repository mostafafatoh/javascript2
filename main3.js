//video 57 58
// console.log(typeof console.log)

// function drivetest(username,age,day){

//     switch(age>18&&day){
// case "sturday":
//     console.log(`welcom ${username} your test in 12pm`)
// break;    
// case "sunday":
// case "monday":
// case "thursday":
// console.log(`welcom ${username} your test in 2pm`)
// break;
// case "wensday":
// case "tuesday":
// console.log(`welcom ${username} your test in 4pm`)
// break;
// case "friday":
// console.log(`no test in this day`)    
// break;
// default:
//     console.log(`welcom ${username} your age under ligeal age sorry we can't do test for you `)
// }


// }

// drivetest("salah",23,"sturday");
// drivetest("ali",22,"monday");
// drivetest("mohamed",19,"friday");


// 

// function genrateyears(start,end,exclude){
// for(let i=start;i<=end;i++){
//     console.log(`year: ${i}`)
    
//     if(i===exclude){
//     console.log("no team in this age ");
//     }
//     else if(i===2010){
//     console.log(`test to join team sunday 3pm`)
 
// }else if(i===2012){
//     console.log(`test to join team sunday 4pm`)
//     }else if(i===2013){
//     console.log(`test to join team sunday 5pm`)
// }else if(i===2014){
//     console.log(`test to join team sunday 6pm`)
// }else if(i===2015){
//     console.log(`test to join team sunday 7pm`)
// }
//   else{
//     console.log("no team in this year")
//   }
// }
// }

// genrateyears(2010,2015,2011)

//video 59

// function calc(num1,num2){
// if(num1<0){
// return ("no");
// }else{
//     return num1*num2
// }
// }
// let result=calc(-4,5)
// console.log(result)

// function genrat(start,end){
// for(let i=start;i<end;i++){
//     if(i>15){
//         return `interruptting`;
//     }
//     console.log(i)
// }
// }
// genrat(0,20)

//video 60


// function saywelcom(username="enter you name please",age="enter your age",){

// console.log(`welcom ${username} we happy to regist to app`)

// }
// saywelcom("sasa",24,)

// video 61

// function names(...employee){
// //   console.log(Array.isArray(numbers))
// let result="";
// for(let i=0;i<employee.length;i++){
//     //console.log(numbers[i])

// result+=employee[i]
// }
// return `employee in that department: ${result}`;
// }
// console.log(names(`ali hosama salah mostafa`))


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



// function showinfo(name,id="un",project="non",rt=0,salary=0,...sk){
// document.write(`<div>`)
// document.write(`<h3>- ${name}</h3>`)
// document.write(`<p>- id: ${id}</p>`)
// document.write(`<h4>- name of project ${project}</h4>`)
// if(salary>6000){
// document.write(`<p>- hour rate:$${rt}</p>`)
// }else{
// document.write(`<p>- hour rate:$${rt+20}</p>`)
// }
// if(sk.length>4){
// document.write(`<p>- we proud of your work and the multie experince you have</p>`)
// }else{
//     document.write(`<p>- we proud of you and we recommend some courses to improve your great exprince </p>`)
// }
// document.write(`<div>`)

// }

// showinfo("ali",2,"google",20,5000,"html","css","javascript","nodejs","nestjs","sql")


//video 64

// let calc=function(num1,num2,num3){
//     return num1*num2/num3
// }

// function fine(){
//     console.log("how are you doing")
// }

// console.log(calc(12,12,4));
// document.getElementById("click").onclick=fine;
// setTimeout(function() {
//     console.log("i am fine")
// }, 3000);
// video 65
// function sayhi(Fname,Lname){
// let message=`Hi`
// function conact(){
//      message=`${message} ${Fname} ${Lname}`
//     }
//     conact()
// return message;
// }
// console.log(sayhi("ali","ali"))

// function sayhi(Fname,Lname){
// let message="hi"
// function conact(){ 
// function fname(){
//     return `${Fname} ${Lname}`
// }
// return `${message} ${fname()}`;
// }

// return conact()
// }
// console.log(sayhi("ali","ali"))

// function sayHello(theName, theGender) {
//   if(theGender==="Male"){
//     console.log(`Hello Mr ${theName} `)
//   }else if(theGender==="Female"){
// console.log(`Hello miss ${theName}`)
//   }else{
// console.log(`Hello ${theName}`)
//   }
// }

// // Needed Output
// sayHello("Osama", "Male"); // "Hello Mr Osama"
// sayHello("Eman", "Female"); // "Hello Miss Eman"
// sayHello("Sameh"); // "Hello Sameh"

// function calculate(firstNum, secondNum, operation) {
// if(secondNum===undefined&&operation===undefined){
//     console.log(` Second Number Not Found`)
// }
//     else if(operation==='subtract'){
//     console.log(firstNum-secondNum)
// }else if(operation==='multiply'){
//     console.log(firstNum*secondNum)
// }else if(operation==='add') {
// console.log(firstNum+secondNum)
// }else{
//     console.log(firstNum+secondNum)
// }
// }

// // Needed Output
// calculate(20); // Second Number Not Found
// calculate(20, 30); // 50
// calculate(20, 30, 'add'); // 50
// calculate(20, 30, 'subtract'); // -10
// calculate(20, 30, 'multiply'); // 600


// function ageInTime(theAge) {
//   if(theAge>100||theAge<10){
//     console.log(`Age Out Of Range`)
//   }else{
//     console.log(theAge*12)
//     console.log(theAge*12*4)  
// console.log(theAge*12*4*7*24)
// console.log(theAge*12*365*24*60)
// console.log(theAge*12*365*24*60*60)
// }
// }

// Needed Output
// ageInTime(110); // Age Out Of Range
// ageInTime(38); // Months Example => 456 Months

// function createSelectBox(startYear, endYear) {
// document.write(`<select>`)
// for(let i=startYear;i<=endYear;i++){
// document.write(`<option value=${i}>${i}</option>`)

// }
// document.write(`</select>`)

// }
// createSelectBox(2000, 2021);
// function multiply(...numbers){
// let result=1
//     for(let i=0;i<numbers.length;i++){
//     if(typeof numbers[i]==="string"){
//         continue;
//      }else {
//     result*=parseInt(numbers[i])
    
// }
//     }
//     console.log(result)    

//     }



// multiply(10, 20); // 200
// multiply("A", 10, 30); // 300
// multiply(100.5, 10, "B"); // 1000



// video 79

// let user={
// thename:"mostafa",
// theage:24,
// sayhello:function(){
//     return `hello`
// },

// };
// console.log(user.theage)
// console.log(user.sayhello())

//video 80(dot,bracitice notation)
// let myvar="country"
// let user={
//     thename:"mostafa",
//     //"country of":"Egypt",
// country:"egypt"
// }

// console.log(user["country of"])//true
// console.log(user.thename)//true
// console.log(user["thename"])//true
// console.log(user[thename])//false
// console.log(user."country of")//false
// console.log(user[myvar])//true

// //video 81
// available=false
// let user={

//     name:"ali",
//     age:26,
//     skills:["html","css","javascript"],
//     available:true,
//     addresses:{
// ksa:"riyadh",
// egypt:{
// one:"cairo",
// two:"giza",
// },
// },
// chick:function(){
// if(this.available===true){
//     return `free for work`
// }else{
//     return `is employee`
// }
// }
// }
// console.log(user.addresses.egypt.one)
// console.log(user["addresses"].egypt.one)
// console.log(user.chick())
// console.log(user.skills[2])

// // video 82 
// let user=new Object({age:21,

// })   


// user.age=24
// user["name of"]="mostafa"
// user.sayhello= function(){
//     return `hello`
// }
// console.log(user["name of"])
// console.log(user.sayhello())

//video 83
// console.log(this)
// console.log(this===window)

// let myvar=10;
// //console.log(window.myvar)
// //console.log(this.myvar)

// function sayhello(){
// console.log(this)
// return this;
// }
// //sayhello()
// //console.log(sayhello()===window)

// console.log()
// document.getElementById("cl").onclick=function(){
//     console.log(this )
// }
// let user={
//     age:38,
//     ageindays:function(){
// return this.age*365
//     },
// };

// console.log(user.age)
// console.log(user.ageindays())

//video 84

// let user={
//     age:20,
// doubleage:function(){
//     return this.age*2;
// },
// };

// console.log(user)
// console.log(user.age)
// console.log(user.doubleage())

// let cobyobj=Object.create(user)
// cobyobj.age=30
// console.log(cobyobj)
// console.log(cobyobj.age)
// console.log(cobyobj.doubleage())


//video 85
// let obj1={
//     prop1:1,
//     meth1:function(){
//         return this.prop1
//     },
// };

// let obj2={
//     prop2:2,
//     meth2:function(){
//         return this.prop2
//     },
// }

// let targetobject={
//     prop1:100,
//     prop3:3
// }

// let finalobj=Object.assign(targetobject,obj1,obj2)
// finalobj.prop1=200
// console.log(finalobj)


// let newobj=Object.assign({},obj1,{prop5:5,prop6:6})
// console.log(newobj)


// 
// let myfriends=["ahmed","sayed","ali",["shady","amr",["mohamed","gamal"]]];

// let [, , ,[a,,[,b]]]=myfriends

// console.log(a);
// console.log(b)


//video 115

// let myfrie=["ahmed","sayed","ali","maysa"]

// let [a,b,c,d,e="sasa"]=myfrie
// console.log(a)
// console.log(b)
// console.log(c)
// console.log(d)
// console.log(e)

// let [,y, ,z]=myfrie
// console.log(y)
// console.log(z)
// video 116

//let myfriends=["ahmed","sayed","ali",["shady","amr",["mohamed","gamal"]]]

//let [,,,[a,,[,b]]]=myfriends
//let [,,,[a,,[,b]]]=myfriends
// console.log(a)
// console.log(b)


//video 117
// let book="video";
// let video="book";

//save book value in stash
//let stash=book //video

//change book value
//book=video
//change video value
// video=stash
// console.log(book)
// console.log(video)
// [book,video]=[book,video]
//  console.log(book)
//  console.log(video)


// video 118

// let user={
//     theName:"mostafa",
//     theAge:24,
//     thetitle:"developer",
//     country:"egypt",
// };
// console.log(user.thename)
// console.log(user.theage)
// console.log(user.thetitle)
// console.log(user.country)

// let theName=user.thename
// let theAge=user.theage
// let thetitle=user.thetitle
// let country=user.country

// const {theName:n,theAge:a,country:c}=user
// console.log(n)
// console.log(a)
// //console.log(thetitle)
// console.log(c)

//video 119


// let user={
//     theName:"mostafa",
//     theAge:24,
//     thetitle:"developer",
//     country:"egypt",
//     thecolor:"black",
// skills:{
// html:70,
// css:80
// },
// };

//const {theName:n,theAge:a,country:c,thecolor:co="red",skills:{html:h,css}}=user

// console.log(n)
// console.log(a)
// console.log(c)
// console.log(co)
//console.log(`my html skills progress ${h}`)
//console.log(`my css skills progress ${css}`)

// const{html:skillone,css:skilltwo}=user.skills
// console.log(`my html skills progress ${skillone}`)
// console.log(`my css skills progress ${skilltwo}`)

//video 120

// let user={
//     theName:"mostafa",
//     theAge:24,
//     thetitle:"developer",
//     country:"egypt",
//     thecolor:"black",
// skills:{
// html:70,
// css:80
// },
// };

// shoedetails(user)
// function shoedetails({theName:a,theAge:g,skills:{css:c}}=user){
// console.log(a);
// console.log(g);
// console.log(c);
// }
 

//video 121

// let user={
//     theName:"mostafa",
//     theAge:24,
//     skills:["html","css","javascript"],
// address:{
//     egyot:"cairo",
//     ksa:"riyadh",
// },
// };

// const{theName:n,theAge:a,skills:[,,three],address:{egyot:e}}=user
// console.log(`your name: ${n}`)
// console.log(`your age: ${a}`)
// console.log(`your last skills is: ${three}`)
// console.log(`your adrdess is: ${e}`)

// //video 122
// let chosen=1;
// let myfriends=[{title:"osama",age:39,avilable:true,skills:["html","css"]},
// {title:"ahmed",age:25,avilable:false,skills:["python","django"]},
// {title:"sayed",age:33,avilable:true,skills:["php","laravel"]}];

// let [a,b,c]=myfriends;
// let fullDetails=function(fobj){
//     const{title:t,age:a,avilable:v,skills:[,last]}=fobj
// console.log(t);
// console.log(a);
// console.log(v===true?"avialable":"not available");
// console.log(last);
// }

// if(chosen===1) fullDetails(a)
// if(chosen===2) fullDetails(b)
// if(chosen===3) fullDetails(c)
    

// // video 123

// let mydata=[1,1,1,2,3]
// let myuniquedata=new Set(mydata)

// console.log(mydata)
// console.log(myuniquedata)
// console.log(myuniquedata.size)
// myuniquedata.add(4)
// console.log(myuniquedata.size)
// console.log(myuniquedata.delete(2))
// console.log(myuniquedata)
// console.log(myuniquedata.size)
// console.log(myuniquedata.has(1))
// myuniquedata.clear()
// console.log(myuniquedata.size)
// console.log(myuniquedata.has(1))



//video 124

// let  myset=new Set([1,1,1,2,3,"A","A"]);
// console.log(myset);
// //size
// console.log(myset.size);
// //values+ keys allias
// let iterator=myset.keys();
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next()); 

// //foreach
// myset.forEach((el)=>{
//    console.log(el)
// });


// //type of data
// //let myw=new WeakSet([1,2,3,4]) //fault

// let myw=new WeakSet([{a:1,b:2,c:3}]);// remeber [{}] 

// console.log(myw);

// let iter=myw.keys();
// console.log(iter.next().value);// fault no keys in weakset


//video 125
//let myobj={}
//let myemptyobj=Object.create(null);
// let mymap=new Map()
// let mynewobj={10:"number","10":"string"};

// console.log(mymap)
// console.log(mynewobj[10])
// let mynewmap=new Map().set("10","string").set(10,"number")
// mynewmap.set(true,"boolean")
// mynewmap.set(function dosomthing(){},"funcation")
// mynewmap.set({a:1,b:2},"object one")
// console.log(mynewmap.get(10))
// console.log(mynewmap.get("10"))
// console.log(mynewobj)
// console.log(mynewmap)


//video 126

// let mymap= new Map([[10,"number"],["10","string"],[false,"boolean"]])

// mymap.set(10,"number")
// mymap.set("10","string")

// console.log(mymap)
// console.log(mymap.get(false))
// console.log(mymap.size)
// console.log(mymap.delete(false))
// console.log(mymap.size)
// mymap.clear()
// console.log(mymap.size)
// console.log(mymap.has(10))


//video 127
// console.log(Array.from("mostafa"))
// console.log(Array.from("12345",(n)=> Number(n) + Number(n)))

// let myarr=[1,1,1,2,4]
// let myset=new Set(myarr)
// console.log(Array.from(myset))
// console.log([...myset])

// function af(){
//      //return Array.from(arguments);
// return arguments;
// };
// console.log(af("mostafa","ali","ahmed",1,2))
//console.log([...af("mostafa","ali","ahmed",1,2)])


//video 129 

//let myarry=[10,20,30,40,50,"A","B"];
//myarry.copyWithin(3)
// console.log(myarry)
//myarry.copyWithin(4,myarry.length-1) 
//console.log(myarry)
//myarry.copyWithin(4,-1)
// myarry.copyWithin(1,-2)
// console.log(myarry)
// myarry.copyWithin(1,-2,-1)
//  console.log(myarry)



//video 130
//let nums=[1,2,3,4,5,6,7,8,9];
//let mynumber=5;
// let chick=nums.some( (e)=> e>5
// )
// console.log(chick)


// let chick=nums.some( function (e){ 
//     return e>this
// },mynumber)
//  console.log(chick)

// function chickvalues(arr,val){
//    return arr.some(function (e){
//        return e===val;
//     });
// }
// console.log(chickvalues(nums,5))
// let obj={
//     min:10,
//     max:20,
// };

// let chickrange=nums.some(function(e){
//     return this.min<=e&&e<=this.max
// },obj) 
// console.log(chickrange)


//video 131

// let mylocation={
//     20:"place 1",
//     30:"place 2",
//     50:"place3",
//     40:"place 4",
// };
// let mainlocation=15;
// let arraloc=Object.keys(mylocation);
// //let arraloc2=Array.from(arraloc,(e)=>+e);
// let arraloc2=arraloc.map((e)=>+e)
// console.log(arraloc2)

// let chick=arraloc2.every(function(e){
//     return e>this
// },mainlocation)
// console.log(chick)



//video 132

// console.log("osama")
// console.log(..."osama")
// console.log([..."osama"])

// let myarray1=[1,2,3]
// let myarray2=[4,5,6]

// let allarrsys=[...myarray1,...myarray2]
// console.log(allarrsys)

// let copiedarray=[...myarray1]
// console.log(copiedarray)

// let allfriends=["osama","ahmed","sayed"]
// let newfri=["sameh","ali"]
// allfriends.push(...newfri)
// console.log(allfriends)

// let math=[10,20,30,40,50]
// console.log(Math.max(...math))

// let obj1={
//     a:1,
//     b:2
// }
// let obj2={
//     c:3,
//     d:4
// };

// console.log({...obj1,...obj2,e:5})




// video 134

// let s="10 20 100 1000 5000"
// let s1="os1 os12 os123 os123Os os12312Os123"

// let invalidemail="mostafa@@@gmail.....com" 
// let validemail="mo@gmail.com"
// let ip="192.168.2.1" //ipv4


//video 135

// let mystring="Hello Elzero Web School I love elzero"

// let re=/elzero/ig
// console.log(mystring.match(re))


//video 136

// let tld="com net info code io org";
// let tldre=/(info|org|net)/ig
// console.log(tld.match(tldre))

// let nums="12345678910"
// let numsre=/[0-2]/ig
// console.log(nums.match(numsre))
// let notnums="12345678910"
// let notnumsre=/[^0-2]/ig
// console.log(notnums.match(notnumsre))

// let specialnums="1!23@456$78%910"
// let notnsre=/[^0-9]/ig
// console.log(specialnums.match(notnsre))


// let practice="Os1 Os1Os Os2 Os8 Os8Os"
// let practicere=/Os[5-9]Os/g
// console.log(practice.match(practicere))



// //video 137
// let reg="AaBbCcFg12!345&*^#%";
// let atozsmall=/[a-z]/g;
// console.log(reg.match(atozsmall))
// let notatozsmall=/[^a-z]/g;
// console.log(reg.match(notatozsmall))
// let AtoZsmall=/[A-Z]/g;
// console.log(reg.match(AtoZsmall))
// let notAtoZsmall=/[^A-Z]/g;
// console.log(reg.match(notAtoZsmall))

// let abe=/[abe]/g
// console.log(reg.match(abe))
// let notabe=/[^abe]/g
// console.log(reg.match(notabe))

// let letterscapandsmall=/[a-zA-Z]/g
// console.log(reg.match(letterscapandsmall))


// let specialonly=/[^a-zA-Z]/g
// console.log(reg.match(specialonly))


// let specialonly2=/[^a-z^A-Z0-9]/g
// console.log(reg.match(specialonly2))


//video 138

// let email="O@@@g...com O@g.com O@g.net A@Y.com O-g.com o@s.org 1@1.com"
// let dot=/./g;
// console.log(email.match(dot))

// let word=/\w/g;
// console.log(email.match(word));

// let valid=/\w@\w.(net|com)/g;
// console.log(email.match(valid))



//video 139
//  let names="sayed 1spam 2spam 3spam spam4 spam5 osama Ahmed Aspamo"

//  let re=/(\bspam|spam\b)/ig
// // console.log(names.match(re))

// console.log(re.test(names))

// console.log(/(\bspam|spam\b)/ig.test("osama"));
// console.log(/(\bspam|spam\b)/ig.test("1spam"));



//video 140
// let mails="o@nn.sa osama@gamil.com elzero@gamil.net osama@gamil.ru"
 //let mail=/\w+@\w+.(com|net)/g;
// let mail=/\w+@\w+.\w+/g;
// console.log(mails.match(mail))
// let nums="0110 10 150 05120 0560 350 00"
// let rnm=/0\d*0/g
// console.log(nums.match(rnm));

// let urls="https://google.com http://www.website.net web.com";
// let urlsre=/(https?:\/\/(www.)?)?\w+.\w+/g
//console.log(urls.match(urlsre))


//video 141

// let serials="S100S S5000S S50000S S950000S"
// console.log(serials.match(/S\d{3}S/ig))
// console.log(serials.match(/S\d{4,5}S/ig))
// console.log(serials.match(/S\d{4,}S/ig))


//video 142
// let mystring="we love programming"
//  let names="1osamaz 2mohammed 3Ahmedz 4moustafaz 5gamalz"
// console.log(/ing$/ig.test(mystring))
// console.log(/lz$/ig.test(names))
// console.log(/^we/ig.test(mystring))
// console.log(/^1o/ig.test(names))
// console.log(/^\s/ig.test(names))

// console.log(names.match(/\d\w{5}(?=z)/ig))
// console.log(names.match(/\d\w{8}(?!z)/ig))


// //video 143
// let sa="we love programming And @ because @ is Amazing";
// console.log(sa.replace("@","javascript"));
// console.log(sa.replaceAll("@","javascript"));
// let re=/@/ig
// console.log(sa.replaceAll(re,"javascript"));
// console.log(sa.replaceAll(/@/ig,"javascript"));



//video 144
// document.getElementById("register").onsubmit=function(){
//     let phoneinput=document.getElementById("phone").value;
//     let phonere=/\(\d{4}\)\s\d{3}-\d{4}/ig //(1234) 567-8910
//     let validationresult=phonere.test(phoneinput)
//     console.log(validationresult)
//     if(validationresult===false){
//         return false;
//     };
    
//     return true;
// }



//video 146
// let url1="elzero.org";
// let url2="http://elzero.org";
// let url3="https://elzero.org"
// let url4="https://www.elzero.org"
// let url5="https://www.elzero.org:8080/articals.php?id=100&cat=topics";
// let url6="https://chatgpt.com/c/6892ae97-5098-8332-8ca5-a8672cce1dcf"
// let re=/(https?:\/\/)?(\w+\.)?\w+\.\w+([\.:\w\d\/\-=&\?]+)?/g
// console.log(url1.match(re))
// console.log(url2.match(re))
// console.log(url3.match(re))
// console.log(url4.match(re))
// console.log(url5.match(re))
// console.log(url6.match(re))





//video 148
// function User(id,name,salary){
// this.i=id;
// this.n=name;
// this.s=salary+10000;

// }

// let userone1=new User(100,"mostafa",1000000)
// let usertwo=new User(101,"ali",100000)
// let userthree=new User(102,"sally",100000)
// console.log(userone1.i)
// console.log(userone1.n)
// console.log(userone1.s)

// console.log(usertwo.i)
// console.log(usertwo.n)
// console.log(usertwo.s)

// console.log(userthree.i)
// console.log(userthree.n)
// console.log(userthree.s)



//video 149

// class User1{
// constructor(id1,username1,salary1){
//     this.i=id1;
//     this.u=username1;
//     this.s=salary1;
// } 
// }


// let userone3=new User1(10,"said",100000);
// console.log(userone3.i);
// console.log(userone3.u);
// console.log(userone3.s);
// console.log(userone3 instanceof User)
// console.log(userone3.constructor===User)


//video 150
// class User2{
//     constructor(id2,username2,salary2){
//         this.i2=id2;
//         this.u2=username2||"unknown";
//         this.s2=salary2>60000?salary2:salary2+5000;
//    this.msg=function(){
//     return `hello ${this.u2}`
//    };
//     };
//     writemsg(){
//   return `welcome ${this.u2}`       
//     };
// }

// let userone4=new User2(2,"hala",120000)
// let usertwo2=new User2(3,"sally",10000)
// console.log(userone4)
// console.log(usertwo2.i2)
// console.log(usertwo2.u2)
// console.log(usertwo2.s2)
// console.log(usertwo2.msg())
// console.log(usertwo2.writemsg())


//video 151

// class User5{
// constructor(id1,username1,salary1){
//     this.i=id1;
//     this.u=username1;
//     this.s=salary1;
// } 
// updateuser(newname){
// this.u=newname;
// }
// }

// let userone5=new User5(2,"ali",1000000);
// console.log(userone5.u);
// userone5.updateuser("moustafa");
// console.log(userone5.u);
// let string1="moustafa";
// let string2=new String("moustafa")
// console.log(typeof string1)
// console.log(typeof string2)

// console.log(string1 instanceof String)
// console.log(string2 instanceof String)

// console.log(string1.constructor===String)
// console.log(string2.constructor===String)

// let num1=1
// let num2=new Number(1)
// console.log(typeof num1)
// console.log(typeof num2)

// console.log(num1 instanceof Number)
// console.log(num2 instanceof Number)

// console.log(num1.constructor===Number)
// console.log(num2.constructor===Number)



//video 152

// class User{
     //static porapirty
//     static count=0
//     constructor(id,username,salary){
//         this.i=id;
//         this.u=username;
//         this.s=salary;
// User.count++;
//     };
     //static method
//     static sayhello(){
//     return `hello ${this.u}`
//     };
// static countmember(){
//     return `member count ${this.count}`
// }

// }



// let userone=new User(1,"mostafa",100000)
// let usertwo=new User(2,"haidy",1000000)

// console.log(userone.u);
// console.log(usertwo.u);
// console.log(usertwo.count);
// console.log(User.count);
// //console.log(usertwo.sayhello())
// console.log(User.sayhello())
// console.log(User.countmember())


//video 153
// parent class
// class User{
//     constructor(id,username,degree){
// this.i=id;
// this.u=username;
// this.d=degree
//     };
//     sayhello(){
//         return `hello ${this.u}`;
//     };
// };

// // derived class
// class Admin extends User{
//     constructor(id,username,permissions){
// super(id,username)
//         this.p=permissions
//     };
    
// };

// class manger extends Admin{
//     constructor(id,username,permissions,seedegree){
// super(id,username,permissions);
// this.seedegree="yes";
//     }
// }

// let Admin1=new Admin(1,"soha",2);
// console.log(Admin1.i);
// console.log(Admin1.sayhello());
// console.log(Admin1.d)// undefined
// console.log(Admin1.p)
// console.log(Admin1.u)


//video 154

// class User{
//   #e;
//     constructor(id,username,esal)
// {
//     this.i=id;
//     this.u=username;
//     this.#e=esal;
// }
// getsal(){
//     return parseInt(this.#e);
// }
// }
// let usero=new User(3,"riham","5000 gh");
// console.log(usero.u);
// console.log(usero.getsal()*0.3);

//video 155

// class User{
//     constructor(id,usename){
//         this.i=id;
//         this.u=usename;
//     };
// }
// let user1=new User(1,"wesam");
// console.log(user1.u)
// console.log(User.prototype)

// let str1="moo"
// console.log(String.prototype)


//video 156

// class User{
//     constructor(id,usename){
//         this.i=id;
//         this.u=usename;
//     };
    
// }
// let user1=new User(1,"wesam");
// console.log(user1.u)
// console.log(User.prototype)
// console.log(user1)

// User.prototype.saywelcom=function(){
// return `hello ${this.u}`;
// }

// Object.prototype.name="moustafa";

// String.prototype.adddot=function(val){
//     return `.${this}.`
// }

// let strin1="moustafa";
// console.log(strin1.adddot());


//video 156
// const myobj={
//     a:1,
//     b:2,
// }
// Object.defineProperty(myobj,'c',{
// writable:false,
// enumerable:true,
// configurable:true,
// value:3,
// })


// Object.defineProperty(myobj,'c',{
// writable:true,
// enumerable:true,
// configurable:true,
// value:3,
// })

// console.log(delete myobj.c)
// //myobj.c=100
// console.log(myobj)

// for(let prop in myobj){
//     console.log(prop,myobj[prop]);
// }


// //video 158
// const myobj={
//     a:1,
//     b:2,
// }

// Object.defineProperties(myobj,{
//     c:{
//         configurable:true,
//         value:3
//     },
//     d:{
//         configurable:true,
//         value:4
//     },
//     e:{
//         configurable:true,
//         value:5
//     },
// })
// console.log(myobj)
// console.log(Object.getOwnPropertyDescriptor(myobj,'d'))
// console.log(Object.getOwnPropertyDescriptors(myobj))




// video 159

// let datenow=new Date()

// console.log(datenow)

// console.log(Date.now())

// let Second=Date.now()/1000;
// console.log(`Second ${Second}`)

// let minutes=Second/60
// console.log(`minutes ${minutes}`)

// let hours=minutes/60
// console.log(`hours ${hours}`)

// let days=hours / 24
// console.log(`days ${days}`)

// let years=days / 365
// console.log(`years ${years}`)



//video 160

// let datenow=new Date()

// let birthdate=new Date("feb 28,2001")

// let datediffren=datenow-birthdate;

// console.log(datediffren);
// console.log(datediffren/1000/60/60/24/365);

// console.log(datenow.getTime())
// console.log(datenow.getDate())
// console.log(datenow.getFullYear())
// console.log(datenow.getMonth())
// console.log(datenow.getDay())
// console.log(datenow.getHours())
// console.log(datenow.getMinutes())
// console.log(datenow.getSeconds())




//video 161

//let datenow=new Date()

// datenow.setTime(0)
// console.log(datenow)

//datenow.setTime(10000)
//console.log(datenow)

// datenow.setDate(35)
// console.log(datenow)


// datenow.setFullYear(2022,11)
// console.log(datenow)

// datenow.setMonth(13,22)
// console.log(datenow)




//video 162

// console.log(Date.parse("feb 28 2001"))

// let date1=new Date(0)
// console.log(date1)


// let date2=new Date(983311200000)
// console.log(date2)


// let date3=new Date("2-28-2001")
// console.log(date3)


// let date4=new Date("2001,2,28")
// console.log(date4)


// let date5=new Date("2001,2")
// console.log(date5)


// let date6=new Date("2001")
// console.log(date6)


// let date7=new Date(2001,1,28,2,10,0)
// console.log(date7)

// let date8=new Date("2001-2-28T01:30:00Z")
// console.log(date8)

// let date9=new Date()
// console.log(date9)





//video 163

// let start=new Date() 

// for(let i=0;i<1000;i++){
//     document.write(`<div>${i}</div>`)
// }

// let end=new Date()

// let duration=end-start
// console.log(duration)




//video 164

// function* getgenrate(){
// yield 1;
// console.log("hello")
// yield 2;
// yield 3;
// yield 4;
// }

// let genrator=getgenrate();

// console.log(typeof genrator)
// console.log(genrator)

// console.log(genrator.next().value)
// console.log(genrator.next().done)
// console.log(genrator.next())


// for(let value of getgenrate()){
//     console.log(value)
// }



//video 165

// function*  generatenumber(){
//     yield 1;
//     yield 2;
//     yield 3;
// }

// function* generateletter(){
//     yield 'a';
//     yield 'b';
//     yield 'c'; 
// }

// function* generateall(){
//   yield*  generatenumber()
//   yield*  generateletter()
//   yield*  [4,5,6]
// }

// let generator=generateall()
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.return('r'))
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())



//video 166

//function* generatenum(){
// yield 1;
// yield 2;
// return 'r';
// yield 3;
// // yield 4;
// let index=0;
// while(true){
//    yield index++;
// };

// }; 

// let generator=generatenum();
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())
// console.log(generator.next())


//video 167
// export{a,b,exp};
// let a=10;
// let b=["ahmed","ali"]
// function exp(){
//     return "export"
// }


//video 168
// export{a,b,exp2 as E};
// let a=10;
// let b=[1,2,3,5];
// function exp2() {
//     return 'export2';
// }

// export default function sayhello(){
//     return `default export`;
// };




//8

// // mod-two.js File
// let a = 10; // Do Not Edit Names
// let b = 20; // Do Not Edit Names
// let c = 30; // Do Not Edit Names
// export{a as numOne,b as numTwo,c as numThree}




//video 172

// const myjsonObjectfroserver='{"user_name":"mostafa","Age":24}';
// console.log(typeof myjsonObjectfroserver) 
// console.log(myjsonObjectfroserver) 

// const myjsobj=JSON.parse(myjsonObjectfroserver)
// console.log(typeof myjsobj) 
// console.log(myjsobj) 

// myjsobj["use_name"]="ali";
// myjsobj["Age"]=26;
// const myjsonobjttoserver=JSON.stringify(myjsobj)
// console.log(typeof myjsonobjttoserver) 
// console.log(myjsonobjttoserver) 




//172

//synchronouns
// console.log("1");
// console.log("2");
// window.alert("stop")
// console.log("3");

//Aysynchronouns
// console.log("1");
// console.log("2");
// setTimeout(()=>
// console.log("wait")
// ,3000)
// console.log("3")



//174
// setTimeout(()=>
//     console.log("web api")
// ,0)
// function one(){
//     console.log("one")
// }
// function two(){
//     one()
//     console.log("two")
// }
// function three(){
//     two()
//     console.log("three")
// }

// three();


//=======================
//console.log("one")
//=======================
// function one(){
//     console.log("one")
// }
//=======================
// function two(){
//     one()
//     console.log("two")
// }

//=======================
// function three(){
//     two()
//     console.log("three")
// }

//=======================
//like execution context in call function above
// console.log("#############")
// console.log("one")
// console.log("two")
// console.log("three")



//175

// console.log("one")
// setTimeout(()=>{
//   console.log("call back queue1")  
// },0)
// setTimeout(() => {
//    console.log("call back queue2") 
// },0);
// console.log("two")

// setTimeout(()=>
// console.log(myvar)
// ,0)
// let myvar=100;
// myvar+=100

// let req=new XMLHttpRequest()
// console.log(req)



//177

// let myreq= new XMLHttpRequest()
// myreq.open("Get","https://api.github.com/users/elzerowebschool/repos",)
// myreq.send()
// console.log(myreq)
// myreq.onreadystatechange=function(){
//     // console.log(myreq.readyState)
//     // console.log(myreq.status)
//     if(this.readyState===4&&this.status===200){
//         console.log(this.responseText)
//     }
// }


//178


// let myreq= new XMLHttpRequest()
// myreq.open("Get","https://api.github.com/users/elzerowebschool/repos")
// myreq.send()
// //console.log(myreq)
// myreq.onreadystatechange=function(){
//     if(this.readyState===4&&this.status===200){
//         //console.log(this.responseText)
//          let jsdata=JSON.parse(this.responseText)
//          //console.log(jsdata)
//          for(let i=0;i<jsdata.length;i++){
//             let div=document.createElement("div")
//             let reponame=document.createTextNode(jsdata[i].full_name);
//              div.appendChild(reponame)
//              document.body.appendChild(div)
//          }
//         }
// }




//video 179

// function myf(e){
//      e.target.style.color="red";
// }

// let p=document.querySelector(".test")
// p.addEventListener("click",myf)

// function iamcallback(){
//      console.log("call back")
// }
// setTimeout(iamcallback,2000);

// setTimeout( _ =>{
//      console.log("download photo")
// setTimeout( _ => {
//    console.log("resize photo")  
// setTimeout(() => {
//      console.log("add logo to photo")
// setTimeout(() => {
//     console.log("show the photo to website") 
// },1000);
// },1000);
// },1000);
// },1000)


//video 180

// const mypromise= new Promise((resolve,reject)=>{
// let conect=true;
// if(conect){
//      resolve("connection established")
// }else{
//      reject(Error("connection failed"));
// }
// })
// console.log(mypromise)
// mypromise.then((resolve)=>console.log(`good ${resolve}`),
// (reject)=>console.log(`bad ${reject}`)
// )


//video 181

// const mypromise2=new Promise((resolve,reject)=>{
// let employeee=["mostafa","said","sameh","walid"];
// if(employeee.length===4){
//  resolve(employeee);    
// }else{
//      reject(Error("not 4 employees"))
// }
// });

// mypromise2.then((resolve=>{
//      resolve.length=2
//      return resolve;
// })).then(
//      (resolve)=>{
//           resolve.length=1;
//           return resolve;
//      }
// ).then((resolve)=>{
//      console.log(`the chossen is ${resolve}`);
// }
// ).catch((reject)=>{
//      console.log(reject)
// }).finally(
//      console.log("operation is done")
// );



//video 182
// const getdata =(api)=>{
//      return new Promise((resolve,reject)=>{
//           let req=new XMLHttpRequest()
//           req.onload=function(){
//                if(this.status===200&&this.readyState===4){
//                resolve(JSON.parse(this.responseText))
//      }else{
//           reject(Error("no data found"))
//      }
// };
// req.open("Get",api)
// req.send()
// })

// }
// getdata("https://api.github.com/users/Moustafafattouh").then((result)=>{
//      result.length=10;
//      return result
// }).then((result)=>{
//      console.log(result[0])
// }).catch((reject)=>{
//      console.log(reject)
// })


//video 183

// fetch("https://api.github.com/users/elzerowebschool/repos").then((result)=>{
//      let mydata=result.json();
//      console.log(mydata);
// return mydata;
// }).then((mydata)=>{
// mydata.length=10;
// return mydata;
// }).then((mydata)=>{
//      console.log(mydata[0].name)
// })


//video 184
// const mypromise1=new Promise((resolve,reject)=>{
//      setTimeout(() => {
//           resolve("i am promise1")
//      },5000);
// })

// const mypromise2=new Promise((resolve,reject)=>{
//      setTimeout(() => {
//           resolve("i am promise2")
//      },1000);
// })

// const mypromise3=new Promise((resolve,reject)=>{
//      setTimeout(() => {
//           reject("i am promise3")
//      },2000);
// })

// Promise.all([mypromise1,mypromise2,mypromise3]).then(
// (resoledvalues)=>console.log(`${resoledvalues}`),
// (reject)=>console.log(`rejected ${reject}`)
// )

// Promise.allSettled([mypromise1,mypromise2,mypromise3]).then(
// (resoledvalues)=>console.log(resoledvalues),
// (reject)=>console.log(`rejected ${reject}`)
// )

// Promise.race([mypromise1,mypromise2,mypromise3]).then(
// (resoledvalues)=>console.log(resoledvalues),
// (reject)=>console.log(`rejected ${reject}`)
// )



// //video 185
// async function getdata(){
//      let users=["mostafa"]
//      if(users.length>0){
//      return  ("user is found");
//      }else{
//      throw new Error("no user")
//      }

     
// }


// function getdata(){
//      let users=["mostafa"]
//      if(users.length>0){
//      return  Promise.resolve("user is found");
//      }else{
//      return Promise.reject("no user yet")
//      }

     
// }

// function getdata(){
//      return new Promise((resolve,reject)=>{
//      let users=["mostafa"]
//      if(users.length>0){
//           resolve("user is found");
//      }else{
//           reject("no user yet")
//      }

//      })
// }

// console.log(getdata)

// getdata().then(
// (resolve)=>console.log(resolve), 
// (reject)=>console.log(`reject ${reject}`)
// )



//video 186

// const mypromise5=new Promise((resolve,reject)=>{
//      setTimeout(() => {
//         reject("reject promise5")  
//      }, 2000);},)

 
// async function getdata(){
//      console.log("before");
//      console.log(await mypromise5.catch((err)=>err)),
//      console.log("after");
// } 

// getdata()



// //video 187
// const mypromise5=new Promise((resolve,reject)=>{
//      setTimeout(() => {
//         reject("promise5")  
//      }, 2000);},)

 
// async function getdata(){
   
//      console.log("before");
// try{
//      console.log(await mypromise5)
// }catch(reason){
//      console.log(`reject ${reason}`)
// }finally{
// console.log("after");
// }
// } 

// getdata()

// async function fetchgetdata(){
   
//      console.log("before fetch");
// try{
//     let mydata=await fetch("https://api.github.com/users/elzerowebschool/repos")
// console.log(await mydata.json())
// }catch(reason){
//      console.log(`reject ${reason}`)
// }finally{
// console.log("after fetch");
// }
// } 

// fetchgetdata()


// const getdat=(api)=>{
//      return new Promise((reso,reje)=>{
//           let req=new XMLHttpRequest()
//           req.onload=function(){
//           if(this.status===200 && this.readyState===4){    
//                reso(JSON.parse(this.responseText))
//                }else{
//                     rejj(Error("error prom"))
//                }
//           };
//      req.open("Get",api);
//      req.send();
//      });
// };


// getdat("https://api.github..com/users/elzerowebschool/repos").then((reso)=>{
//      reso.length=10;
//      return reso
// }).then((reso)=>{
//      console.log(reso[0].name)
// }).catch((reje)=>{
//      console.log(reje);
// })


// fetch("https://api.github.com/users/elzerowebschool/repos").then((res)=>{
//      //console.log(res)
// let mydata=res.json() 
// //console.log(mydata)
// return mydata;
// }).then((mydata)=>{
//      mydata.length=10;
//      return mydata;
// }).then((mydata)=>{
//      console.log(mydata[0].name)
// })


// const prom1=new Promise((res,rej)=>{
//      setTimeout(()=>{
// res("prom 1");
//      },5000);
// });



// const prom2=new Promise((res,rej)=>{
//      setTimeout(()=>{
// res("prom 2");
//      },1000);
// });


// const prom3=new Promise((res,rej)=>{
//      setTimeout(()=>{
// rej("prom 3");
//      },2000);
// });

// Promise.race([prom1,prom2,prom3]).then(
// (rescvalues)=>console.log(`res ${rescvalues}`),
// (rej)=>console.log(`rej ${rej}`)
// );


// function getdata(){
//           let users=["mostafa"]
//           if(users.length>0){
//              return Promise.res("user found")
//           }else{
//            return Promise.re(Error("no user"));
//           }
//      }


// getdata().then(
//      (res)=>console.log(res),
//      (reej)=>console.log(reej))


     
// async function getdata(){
//           let users=["mostafa"]
//           if(users.length>0){
//              return ("user found")
//           }else{
//            throw new Error("no user");
//           }
//      }


// getdata().then(
//      (res)=>console.log(res),
//      (reej)=>console.log(reej))

//      console.log(getdata())


// const prooo=new Promise((ress,rejj)=>{
//      setTimeout(()=>{
//           rejj(Error("good"))
//      })
// });

// async function data(){
//      console.log("before")
// console.log(await prooo.catch((err)=>err)) 
//      console.log("after")
// }

// data()



// const prooo=new Promise((ress,rejj)=>{
//      setTimeout(()=>{
//           rejj(Error("good"))
//      })
// });

// async function data(){
//      console.log("before")
// try{
//      console.log(await prooo) 
// }catch(rejj){
//      console.log(rejj)
   
// }finally{
//  console.log("after")
// }
//  }

// data()


// async function data(){
//      console.log("before fetch")
// try{
//      let mydata=await fetch("https://api.github.com/users/elzerowebschool/repos")
// console.log(await mydata.json())
// }catch(rejj){
//      console.log(rejj)
   
// }finally{
//  console.log("after fetch")
// }
//  }

// data()
