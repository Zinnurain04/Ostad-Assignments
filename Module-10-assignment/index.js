function calculateDifference(a, b){
    return a-b;
}
console.log(calculateDifference(5, 2));

function isOdd(num){
    if(num % 2 != 0){
     return true
    }else{
        return false;
    }
}

console.log(isOdd(5));

const numbers = [12, 20, 31, 15, 10, 45];
function findMin(){
    let sorted = numbers.sort();
    console.log(sorted.at(0));
}
findMin();

function filterEvenNumbers(){
    let evenNumbers = numbers.filter((number)=>{
        if(number % 2 == 0){
            return number;
        }
    })
}
filterEvenNumbers();

function sortArrayDescending(){
    let descendingArray = numbers.toSorted()
}
