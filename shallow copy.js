let obj_one = {
    userName:"Aman",
    age:46
}
let obj_two = obj_one;
obj_two.userName = "Crazy";
console.log(obj_one);
console.log(obj_two); 



let obj = {
        name:"Dinesh",
        age:22
    }
let obj2 = {...obj};
obj2.name="Manny";
console.log(obj);
console.log(obj2);