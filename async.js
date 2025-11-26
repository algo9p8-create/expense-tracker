// let a = 10;
// let b = 20;
// function compareValues() {
//     return new Promise ((resolve,reject) => {
//         if(a === b) {
//             resolve("A equals b");
//         }else {
//             reject("A does not equals b");
//         }
//     });
// }
// compareValues()
// .then((response) => console.log(response))
// .catch((error)=> console.log(error));

fetch("https://jsonplaceholder.typicode.com/users/1")
.then((response) => response.json())
.then((data)=> {
    console.log(data.address.city);
})
.catch((error)=> {
    console.log(error);
});
