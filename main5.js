// console.table(["ahme","al","saa"])

// console.log("alll www %csss","color:red;font-size:40")

// console.group("groub 1")
// console.log("message 1")
// console.log("message 2")
// console.group("child groub")
// console.log("message 1")
// console.log("message 2")
// console.group("Grand child groub")
// console.log("message 1")
// console.log("message 2")
// console.groupEnd()
// console.groupEnd()
// console.groupEnd()
// console.group("groub 2")
// console.log("message 1")
// console.log("message 2")


//10
// console.log("mohamed")
// console.log(typeof "mohamed")
// console.log(12)
// console.log(typeof 12)
// console.log([10,20,30])
// console.log(typeof [10,20,30])
// console.log({country:"egy",name:"mostafa",age:24})
// console.log(typeof {country:"egy",name:"mostafa",age:24})
// console.log(true)
// console.log(typeof true)




//15
// var name1="mostafa";
// console.log(name1)
// console.log(hello)
// hello.innerHTML="optional"


// console.log(a);
// var a=2
// let a=3;

// console.log("\"mostafa\"")

// console.log("\\\"mostafa\"")


// console.log("\"mostafa\"\
//  fattouh\
//  mohamed")


// let q="mostafa";
// let b="fattouh";
// console.log(q+" "+b)

//16
// let w="mostafa";
// let t="fattouh";
// let g="mohamed";
// let p="ahmed";
// console.log(`${w} ${t} ${g} ${p}`)
 
// let title="templet literal"
// let des="temp"
// let card=`
// <div class="card">
// <div class="child">
// <h2>${title}</h2>
// <p>${des}</p>
// <div>
// <div>`



// assigment
// let num1=10;
// let num2=20;
// console.log(num1+""+num2)
// console.log(typeof (num1+""+num2))
// console.log(`${num1}${num2}`)
// console.log(typeof(`${num1}${num2}`))
// console.log(num2+"\n"+num1)
// console.log(`${num2}
// ${num1}`)




// console.log(elzero.innerHTML)
// console.log(typeof elzero)

// console.log("`I'm In\n\
// \\\\\
// \nLove \\\\ \"\"\" '''\
// \n++ With ++\
// \n\\\"\"\"\\\"\"\"\
// \n\"\"JavaScript\"\"``")

// `I'm In
// \\
// Love \\ """ '''
// ++ With ++
// \"""\"""
// ""JavaScript""``

// let a = 21;
// let b = 20;
// let c="_"+a+b+"_"
// let count=[a,b,"a"]
// console.log(`_${a}${c.repeat(count.length)}${b}_`); // _21_2021_2021_2021_20_



//18
// console.log(10+10);
// console.log(10+"sasa")//string
// console.log(10-20);
// console.log(10-"sasa")//NaN
// console.log(10*10)//100
// console.log(10* -20);
// console.log(20/5);
// console.log(20/6);
// console.log(21%2)//1



//19

// console.log(+"100")
// console.log(+"-100")
// console.log(+"sasa")//NaN
// console.log(-"100")
// console.log(-"-100")
// console.log(+0xff)
// console.log(+false)
// console.log(+null)
// console.log(+true)
// console.log(Number("100"))


// //20
// let a=10;
// let b="20"
// let c=true;
// console.log(a+b)//string
// console.log(a + +b)//number
// console.log(a-b)//number
// console.log(!c-c)//-1
// console.log(c+a)
// console.log(a+ +b+c)



//21

// let a=10;

// a+=20
// a+=70
// a-=50
// a/=5

// console.log(a)


//22 challenge
// let a="-100";
// let b="20";
// let c=30;
// let e=true;
// console.log(-a * +b)
// console.log((++e *++b)+ -a+ ++c)


// assigment 18 to 22



//1
// Replace ? With Arithmetic Operators
// console.log(((10 * 20) + (15 % 3)) + (190 + 10 - 400)); // 0



// //2
// let num = 3;

// // Solution One
// console.log(num+num); // 6

// // Solution Two
// console.log(num+true+true+true); // 6

// // Soultion Three
// console.log(num * --num); // 6

// // Soultion Four
// console.log(num++ *num); // 6

// // Solution Five
// console.log(num **num /num -num); // 6

// // Solution Six
// console.log(++num * --num / --num); // 6



//3
// let num = "10";

// // Solution One
// console.log(+num + +num); // 20

// // Solution Two
// console.log(Number(num)+Number(num)); // 20

// // Solution Three
// console.log(num - -num); // 20

// // Solution Four
// console.log(+num* (true+true)); // 20




// let points = 10;

// points=points+true+true+true

// console.log(points); // 13
// points=--points-(true + true +true +true)
// console.log(points); // 8;


//23

// console.log(1000000);
// console.log(1e6);
// console.log(10**6)
// console.log(1000000.00)
// console.log(Number.MAX_SAFE_INTEGER)
// console.log(Number.MAX_VALUE)



//24

// console.log((10).toString())//string
// console.log((10.2134).toFixed(1))
// console.log(parseInt("10 mostafa"))//10 number
// console.log(parseInt("10.1223 mostafa"))//10 number
// console.log(parseFloat("10.1223 mostafa"))//10.1223 float
// console.log(Number.isInteger("10"))//false
// console.log(Number.isInteger(10))//true
// console.log(Number.isInteger(10.33))//false
// console.log(Number.isNaN("sasa"/10))//true



//25

// console.log(Math.round(10.3))//10
// console.log(Math.round(10.6))//11
// console.log(Math.ceil(10.3))//11
// console.log(Math.floor(10.6))//10
// console.log(Math.min(100,200,300))//100
// console.log(Math.max(100,200,300))//300
// console.log(Math.pow(2,3))//8
// console.log(Math.trunc(10.5))//10
// console.log(Math.random())



//26

// let a=1_00;
// let b=2_00.5;
// let c=1e2;
// let d=2.4;

// console.log(parseInt(Math.min(a,b,c,d)))//2
// console.log(Math.pow(a,Math.trunc(d)))//10000=a+d

// console.log(Math.trunc(d))
// console.log(Math.floor(d))
// console.log(parseInt(d))
// console.log(Math.round(d))

// //b,d
// console.log((Math.trunc(b)/Math.ceil(d)).toFixed(2))//66.67 string
// console.log(Math.ceil(b)/Math.ceil(d))//67 number




//27
// let w="mostafa"
// console.log(w[2]);//s
// console.log(w.charAt(2));//s
// console.log(w.length);
// console.log(w.toLowerCase());
// console.log(w.toUpperCase());
// console.log(w.charAt(2).toUpperCase());
// console.log(w.trim());



//28 

//  let sa="mostafa fattouh"
//  console.log(sa.indexOf("fa",1))//5
//  console.log(sa.indexOf("m",2))//-1
//  console.log(sa.indexOf("t",1))//3
//  console.log(sa.lastIndexOf("t"))//11
//  console.log(sa.slice(1,4))//ost //not include end
//  console.log(sa.repeat(2))//mostafa fattouhmostafa fattouh
//  console.log(sa.slice(1,5).repeat(3))//ostaostaosta
//  console.log(sa.split("",10))//["m","o","s","t","a","f","a","","f","a"] array



//29

// let ss="mostafa fattouh mohamed";
// console.log(ss.substring(2,4))//st
// console.log()
// console.log(ss.substr(3,5))//tafa
// console.log(ss.substr(0,5))//mosta
// console.log(ss.includes("f",10))//false
// console.log(ss.includes("f",8))//true
// console.log(ss.startsWith("o",1))//true
// console.log(ss.startsWith("m",1))//false
// console.log(ss.startsWith("m",0))//true
// console.log(ss.endsWith("a",10))//true
// console.log(ss.endsWith("a",11))//false


//30
// let a="Mostafa fattouh mohamed";
// console.log(a.charAt(2).toUpperCase()+a.slice(3,7))//Stafa
// console.log(a.charAt(a.length-4).toUpperCase().repeat(8))
// console.log(a.split(" ",1))//['Mostafa']
// console.log(`${a.substr(0,6)} ${a.substr(a.length-6)}`)//Mostafa fattouh
// console.log(`${a.charAt(0).toLowerCase()}${a.slice(1,a.length-1).toUpperCase()}${a.charAt(a.length-1).toLowerCase()}`)//mOUSTAFA FATTOUH MOHAMEd



//assigment 23 to 26
// // Examples
//1

// console.log(100_000); // 100000
// console.log(100000); // 100000
// console.log(5e4 + 5e4); // 100000

// console.log(10e4); // 100000
// console.log(10**5); // 100000
// console.log(10*10*10*10*10); // 100000
// console.log(Math.pow(10,5)); // 100000
// console.log(Math.ceil(99999.1)); // 100000
// console.log(Math.floor(100000.9)); // 100000
// console.log(Math.trunc(100000.4)); // 100000
// console.log(Math.round(99999.6)); // 100000
// console.log(parseInt("100000 mm")); // 100000
// console.log(Number((100000.22).toFixed(0))); // 100000


//2
// console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991

//3
// console.log(Math.pow(Number.MAX_SAFE_INTEGER/Number.MAX_SAFE_INTEGER+true,true+true+true+true)); // 16


//4
// let myVar = "100.56789 Views";

// console.log(parseInt(myVar)); // 100
// console.log(Number(parseFloat(myVar).toFixed(2))); // 100.57

// //5
// let num = 10;

// console.log(Number.isInteger(num)+Number.isInteger(num)); // 2


//6
// let flt = 10.4;

// console.log(Math.trunc(flt)); // 10
// console.log(Math.floor(flt)); // 10
// console.log(Math.round(flt)); // 10
// console.log(parseInt(flt)); // 10
// console.log(Number(flt.toFixed(0))); // 10


// console.log(Math.floor(Math.random() *4)+1);


//assiment 27 to 30

//1
// let userName = "Elzero";
// console.log(userName.slice(0,1).toLowerCase()); // e
// console.log(userName.substr(0,1).toLowerCase()); // e
// console.log(userName.charAt(0).toLowerCase()); // e
// console.log(userName[0].toLowerCase()); // e
// console.log(userName.substring(0,1).toLowerCase()); // e
// console.log(userName.split("",1).toString().toLowerCase().repeat(3)); // eee


//2
// let word = "Elzero";
// let letterZ = "z";
// let letterE = "e";
// let letterO = "O";

// console.log(word.includes(letterZ)); // True
// console.log(word.startsWith(letterE.toUpperCase())); // True
// console.log(word.endsWith(letterO.toLowerCase())); // True


//31

// console.log(10=="10")//true compare value only
// console.log(10==10)//true
// console.log(10!="10")//false
// console.log(10==="10")//false compare value and data type
// console.log(10!=="10")//true
// console.log(10===10)//true
// console.log(10<11)//true bigger than
// console.log(10<9)//false
// console.log(10>9)//true 
// console.log(10<=10)//true
// console.log(typeof "mostafa" === typeof"fattouh")//true
// console.log("mostafa" ==="fattouh")//false


//32

// console.log(!(10=="10"))//false
// console.log(!true)//false
// console.log(!false)//true
// console.log(10=="10"&&10>9)//true
// console.log(10=="10"&&10>10)//false
// console.log(10=="10"||10>10)//true
// console.log(10=="10"||10>9)//true



//33

// let price=100;
// let disc=true;
// let disc2=true;
// let discountamount=30;
// if(disc===false){
// price-=discountamount;
//     console.log(price);
// }else if(disc2===false){
//     price-=discountamount*2
//     console.log(price);
// }else{
//     console.log(price)
// }


//34
// class shop{
// constructor(disc,country){
// this.p=100;
// this.d=disc;
// this.d2=30;
// this.d3=30;
// this.c=country;
// }
//  product(){
// if(this.d===true){
// this.p-=this.d2
// if(this.c==="egy"){
//     this.p-=this.d3
//     console.log(this.p)
// }
// }else{
//     console.log(this.p)
// }
// }
// }


// let cust=new shop(true,"egy")

// cust.product()


//35

// let name1="mostafa";
// let gender="male";
// let age=24

// gender==="male"?console.log(`Mr ${name1}`):console.log(`Mrs ${name1}`)



// //36
// let price=0;
// console.log(`price is ${price||200}`)//200
// console.log(`price is ${price??200}`)//0
        

//37

// let a=10;

// a<10?console.log(a):a>=10&&a<=40?console.log("10 to 40"):a>40?console.log(">40"):console.log("unkown");


// let st="Elzero Web school";

// if(typeof st===typeof "34"){
//     console.log("good")

// }

// if(st.includes("W") ==="W".includes("W")){
// console.log("good")

// }


// if(st !=="string"){
// console.log("good")

// }

// if(typeof st === typeof"number"){
//     console.log("good")
// };

// if(st.slice(0,6).repeat(2)==="ElzeroElzero"){
//     console.log("good")
//}




//38

// let day=0;


// switch(day){
// case 0:
//        console.log("sturday");
//        break;
// case 1:
//        console.log("sunday");
//        break; 
// case 2:
//        console.log("monday");
//        break;
// case 3:
//        console.log("tuesday");
//        break;
// default:
//     console.log("unknown");
//     break;
// }



//39

// let job="Manger";
// let salary=0;

// switch(job){
// case "Manger":
//              salary=8000;
//              console.log(salary);
//              break;
// case "IT":
// case "Support":
//               salary=6000;
//               console.log(salary);
//               break;
// case "Develper":
// case "Designer":
//                 salary=7000;
//                 console.log(salary)    
//                 break;
            
// default: 
//                 salary=4000;
//                 console.log(salary);            
// }


// let holiday=0;
// let money=0;

// if(holiday===0){
//     money=5000;
//     console.log(money);
// }else if(holiday===1&&holiday===2){
//     money=3000;
//     console.log(money);
// }else if(holiday===4){
// money=1000;
// console.log(money);
// }else if(holiday===5){
//     money=0;
// console.log(money)
// }else{
//     money=0;
//     console.log(money);
// }


//assigment 31 to 32

// //1
// console.log(100 == "100"); // true
// console.log(typeof 100 == typeof 1000); // true
// console.log(110 > 100 && 10 < 20); // true
// console.log(-10 == "-10"); // true
// console.log(! -50 != +"-40"); // true
// console.log(! 10 != -"-40"); // true
// console.log(! "10" != 10); // true
// console.log(! (20 < false)); // true



//2
// let num1 = 10;
// let num2 = 20;

// console.log(num1<num2); // true
// console.log(num1!=num2); // true
// console.log(typeof num1=== typeof num2); // true
// console.log(!(num1==num2)); // true
// console.log(num1 !== num2); // true
// console.log(num2>num1); // true



//3

// let a = 20;
// let b = 30;
// let c = 10;

// console.log(a < b && a > c || a > b); // true
// console.log(a < b && a > c); // true
// console.log(!(a > b) && !(a == b) && !(a == c) && !(a == c)); // true


//assigment 33 to 37

//1
// Test Case 1
//let num = 9; // "009"

//num<10?console.log(`00${num}`):num>10&&num<100?console.log(`0${num}`):num>=100?console.log(num):console.log("unknown");

// Test Case 2
//let num = 20; // "020"

//num<10?console.log(`00${num}`):num>10&&num<100?console.log(`0${num}`):num>=100?console.log(num):console.log("unknown");

// Test Case 3
// let num = 110; // "110"

// num<10?console.log(`00${num}`):num>10&&num<100?console.log(`0${num}`):num>=100?console.log(num):console.log("unknown");



//2

// let num1 = 9;
// let str = "9";
// let str2 = "20";

// if(num1==str){
//     console.log(`{num1} Is The Same Value As {str}`)
// }
// if(num1==str&&typeof num1 !== typeof str){
//     console.log(`{num1} Is The Same Value As {str} But Not The Same Type`)
// }

// if(num1 != str2 && typeof num1 !== typeof str2){
//     console.log(`{num1} Is Not The Same Value Or The Same Type As {str2}`)
// }

// if(typeof str === typeof str2 && str !=str2){
//     console.log(`{str} Is The Same Type As {str2} But Not The Same Value`)
// }
// // Output
// "{num1} Is The Same Value As {str}"
// "{num1} Is The Same Value As {str} But Not The Same Type"
// "{num1} Is Not The Same Value Or The Same Type As {str2}"
// "{str} Is The Same Type As {str2} But Not The Same Value"



//3

// let num1 = 10;
// let num2 = 30;
// let num3 = "30";


// if(num3>num1 && typeof num3 !== typeof num1&&
// num3>num1 && num3==num2 &&typeof num3 !== typeof num2&&
// num3!==num1 && typeof num3 !== typeof num2){
// console.log("30 Is Larger Than 10 And Type string Not The Same Type As number\n\
// 30 Is Larger Than 10 And Value Is The Same As 30 And Type string Not The Same Type As number\n\
// {num3} Value And Type Is Not The Same As {num1} And Type Is Not The Same As {num2}")    
// }

// // Needed Output
// "30 Is Larger Than 10 And Type string Not The Same Type As number"
// "30 Is Larger Than 10 And Value Is The Same As 30 And Type string Not The Same Type As number"
// "{num3} Value And Type Is Not The Same As {num1} And Type Is Not The Same As {num2}"


//4

// Edit What You Want Here

// let num1 = 11;
// let num2 = 10;
// let num3 = 11;
// let num4 = 33;

// // Condition 1

// if (num1 > num2) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 2

// if (num1 > num2 && num1 < num4) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 3

// if (num1 > num2 && num1 === num3) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 4

// if ((num1 + num2) < num4) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 5

// if ((num1 + num3) < num4) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 6

// if ((num1 + num2 + num3) < num4) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 7

// if (num4 - (num1 + num3) + num2 === 21) {
//   console.log("True");
// } else {
//   console.log("False");
// }




//assigment 38 to 39

//let day = "   friday  ";
// You Need To Remove Spaces And Make First Letter Capital => Friday

// let day = "Friday";
// let day = "Saturday";
// let day = "Sunday";
// // Output => "No Appointments Available"

// let day = "Monday";
// let day = "Thursday";
// // Output => "From 10:00 AM To 5:00 PM"

// let day = "Tuesday";
// // Output => "From 10:00 AM To 6:00 PM"

// let day = "Wednesday";
// // Output => "From 10:00 AM To 7:00 PM"

// let day = "World";
// // Output => "Its Not A Valid Day"

// switch(`${day.trim().charAt(0).toUpperCase()}${day.trim().slice(1,day.length)}`){
// case "Friday":
// case "Saturday":
// case "Sunday":
//                    console.log(`No Appointments Available`); 
//                    break;      
// case "Monday":
// case "Thursday":    
//                    console.log(`From 10:00 AM To 5:00 PM`);
//                    break;
// case "Tuesday":
//                    console.log(`From 10:00 AM To 6:00 PM`);                   
//                    break;
// case "Wednesday":                
//                    console.log(`From 10:00 AM To 7:00 PM`);                   
//                    break;
// default:
//                    console.log("Its Not A Valid Day")                
//                    break;                
//                 }






// //40
// let array=["ahmed","ali","mohamed",["saad","samy"]]

// console.log(array[2])
// console.log(array[3][1])

// array[1]="mosatafa";
// console.log(array[1]);


//41

//  let array=["ahmed","ali","mohamed","saad","samy"]

// console.log(array.length)//5

// array[4]="mostafa";
// console.log(array);

// array[5]="ali";
// console.log(array)

// array[array.length]="saed";
// console.log(array);

// array.length=3
// console.log(array)
//42

//  let array=["ahmed","ali","mohamed","saad","samy"]

//  array.unshift("sasa","salah");
// console.log(array);

// array.push("push","pop");
// console.log(array);

// let a=array.shift();
// console.log(array);

// console.log(a)//sasa

// let b=array.pop();
// console.log(array);

// console.log(b);



//43

// let array=["ahmed","ali","mohamed","saad","samy","ali"]


// console.log(array.indexOf("mohamed"));//2

// console.log(array.indexOf("mohamed",3))//-1

// console.log(array.lastIndexOf("ali"))//5

// console.log(array.indexOf("ali"))//1

// console.log(array.includes("ali"))//true

// console.log(array.includes("sasa"))//false



//44

// let arr22=[10,20,30,1000,40,200,"sasa","zaki"];

// console.log(arr22.sort());

// console.log(arr22.reverse());



//45

// let array=["ahmed","ali","mohamed","saad","samy","ali"]

// console.log(array.slice(1,3))//["ali","mohamed"]

// console.log(array.slice(-2))//["samy","ali"]

// let a= array.splice(1,3)//["ali","mohamed","saad"]
// console.log(array)
// console.log(a);



//46
// let f1=["ahmed","omar","sasa","osama","omar"];
// let f2=["haidy","farah","riham"];

// let allf=f1.concat(f2,"soha");
// console.log(allf);

// console.log(allf.join(" "));



//47

// let zero=0;

// let counter=3;

// let my=["Ahmed","Mazero","Elham","Osama","Gamal","Ameer"];

// console.log(`${my.reverse().slice(--counter)}`)//[osama,elham,mazero,ahmed]

// console.log(my.reverse().slice(++zero,++counter).reverse())//["Elham","Mazero"]

// console.log(`${my[--counter].slice(--zero,counter)}${my[++zero].slice(counter)}`)//Elzero

// console.log(`${my[zero].slice(-counter).charAt(--zero)}${my[++counter].charAt(zero)}`)



// 40 to 47

// //1
// let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
// let num = 3;

// // Method 1
// console.log(myFriends.slice(myFriends.length-(++num),--num)) // ["Ahmed", "Elham", "Osama"];

// // Method 2
// console.log(myFriends.reverse().splice(-num).reverse()); // ["Ahmed", "Elham", "Osama"];



//2
// let friends = ["Ahmed", "Eman", "Osama", "Gamal"];

// // Write Your Code Here
// friends.pop()
// friends.shift()
// console.log(friends); // ["Eman", "Osama"]



//3

// let arrOne = ["C", "D", "X"];
// let arrTwo = ["A", "B", "Z"];
// let finalArr = [];

// finalArr=finalArr.concat(arrOne,arrTwo).sort().reverse()

// console.log(finalArr); // ["Z", "X", "D", "C", "B", "A"]



//4

// let website = "Go";
// let words = [`${website}ogle`, "Facebook", ["Elzero", "Web", "School"]];

// console.log(words[website.length][0].slice(website.length).toUpperCase()); // ZERO



//5

// let needle = "JS";
// let haystack = ["PHP", "JS", "Python"];

// if(haystack.includes(needle)){
//     console.log("found")
// }

// if(haystack.indexOf(needle)!==-1){
//     console.log("found")
// }

// if(haystack.lastIndexOf(needle)!==-1){
//     console.log("found")
// }



//6

// let arr1 = ["A", "C", "X"];
// let arr2 = ["D", "E", "F", "Y"];
// let allArrs = [];

// allArrs=(allArrs.concat(arr1,arr2).sort().slice(-arr1.length)).join("").toLowerCase()

// console.log(allArrs); // fxy





//48 to 53


// let start = 10;
// let end = 100;
// let exclude = 40;

// for(let i=start;i<=end;i+=start){
//     if(i===exclude){
//         continue;
//     }
//     console.log(i)
// }

// Output


//2

// let start = 10;
// let end = 0;
// let stop = 3;

// for(let i=end;i<=start;i++){
//     if(i<start){
//     if(i<stop){
//         continue;
//     }
//         console.log(`${end}${i}`)
    
//     }else{
//     console.log(i);
// }
// }
// Output
// 10
// 09
// 08
// 07
// 06
// 05
// 04
// 03


//3


// let start = 1;
// let end = 6;
// let breaker = 2;


// for(let i=start;i<=end;i++){
//     console.log(i)
//     for(let j=breaker;j<end;){
//         console.log(`--${j}`);
//         j+=breaker;
//     }
// }
// Output
// 1
// -- 2
// -- 4
// 2
// -- 2
// -- 4
// 3
// -- 2
// -- 4
// 4
// -- 2
// -- 4
// 5
// -- 2
// -- 4
// 6
// -- 2
// -- 4


//4


// let index = 10;
// let jump = 2;
// let i=index;
// for (;;) {
//     if(i>jump){
//     console.log(i);
// i-=jump;
//     }else{
//         break;
//     }
// }

// Output
// 10
// 8
// 6
// 4



// //5
// let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
// let letter = "a";
// let i=+false
// for(;i<friends.length;i++){
//     if(friends[i].startsWith(letter.toUpperCase())){
//         continue;
//     }
//     console.log(`${i} => ${friends[i]}`)
// }


// // Output
// "1 => Sayed"
// "2 => Eman"
// "3 => Mahmoud"
// "4 => Osama"
// "5 => Sameh"