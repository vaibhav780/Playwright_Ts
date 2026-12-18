console.log("This is js");
let a = 5;
console.log(typeof(a))

const name = "vaibhav";
const role = "QA";
const city = "pune";

function basic(name: string, role: string, city: string){
    return `Hi ${name} is ${role} living in ${city} `;
}

console.log(basic('vaibhav','qa','pune'))


function evodd(num: number){
    if(num %2 ===0){
        return `${num} is even`;
    }else{
        return ` ${num} is odd`;    
    }
}

console.log(evodd(12));


function rev(input :string){
    return input.split('').reverse().join('');
}
console.log(rev('vaibhav'));

function palidm(input2 :string){
    var rev =input2.split('').reverse().join('');
    if (input2===rev){
        return `${input2} is palidrome`
    }else{
        return `${input2} is not palidrome`
    }
}
console.log(palidm('madam'));
let num1 =5;
for(let i=0;i<=num1;i++){
    console.log(i);
}