
// for-of loop
const arr = [1,22,3,4,5];
for(const num of arr){
  // console.log(num);
}

const greetings = 'good morning';
for(const greet of greetings){
  // console.log(greet);
}

// Maps 
const map = new Map();
map.set('IN', 'India')
map.set('FR', 'France')
// console.log(map);

for(const [key, value] of map){
  // console.log(`${key} ${value}`);
}


const myobj = {
  game1: 'cricket',
  game2: 'football',
}
// for(const [key,value] of myobj){
  // console.log(`${key} ${value}`);
// }


// for in loop
for (const key in myobj){
  // console.log(`${key} : ${myobj[key]}`);
}

const arrForIn = ['python', 'js', 'cpp'];
for(const key in arrForIn){
  // console.log(arrForIn[key]);
}

const arrforEach = ['python', 'js', 'cpp','html','css'];
arrforEach.forEach((item)=>{
  // console.log(item)
});


const arrInObjForEach = [
  {languageName : 'HTML',
    languageExt : 'html'
  },
  {languageName : 'CSS',
    languageExt : 'css'
  },
  {languageName : 'JAVASCRIPT',
    languageExt : 'js'
  },
  {languageName : 'REACT JS',
    languageExt : 'jsx'
  },
];
arrInObjForEach.forEach((item)=>{
  // console.log(item.languageName)
});


const arrforEachReturnVal = ['python', 'js', 'cpp','html','css'];
// const values = arrforEachReturnVal.forEach((item)=>console.log(item))
// console.log(values);


const mynum = [1,2,3,56,78,34,676,88,887,32];
// let mynumvalues = mynum.filter((num)=>(
//   num > 20
// ))
// console.log(mynumvalues);



const mynumvaluesForEach = [];
mynum.forEach((num)=>{
  if(num>10){
    mynumvaluesForEach.push(num);
  }
})
// console.log(mynumvaluesForEach);



const books = [
  {title : 'book1', publish:'1990',},
  {title : 'book2', publish:'1994',},
  {title : 'book3', publish:'1996',},
  {title : 'book4', publish:'1999',},
  {title : 'book5', publish:'1999',},
  {title : 'book6', publish:'2010',},
  {title : 'book7', publish:'1899',},
];
const booksVal = books.filter((item)=>{
  return item.publish >='2005'
})
// console.log(booksVal);



const mynumMapFilterReduce = [1,2,3,11,22,30,56,78,34,676,88,887,32];
const mynumMapFilterReduceval = mynumMapFilterReduce.map((num)=>{
  return num+10;
}).filter((num)=>{
  return num>50;
}).reduce((acc,currVal)=>{
  console.log(`acc ${acc} currval : ${currVal}`)
  return acc + currVal;
},0)
console.log(mynumMapFilterReduceval);