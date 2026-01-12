alert("JAVASCRIPT CONNECTED")


//    --Metromonial Software--
let gender = "Male";
let income = 100000;
let area = "Dhaka";
let propertyAmount = 1000000;
// Note: All Criteria Required


if (gender == "Male") {
    if (income >= 100000) {
        if (area == "Dhaka") {
            if (propertyAmount >= 1000000) {
                console.log("Congratulations!! You are Selected.")
            } else {
                console.log("Too Much Goribs")
            }
        } else {
            console.log("Geramer Chacjto Bhai")
        }
    } else {
        console.log("Fokirs Are Not Allowed!");
    }
} else {
    console.log("Error! We Are Looking For Male");
}
//----------------------------------------------------------------

//----MarkSheet----

// Marks Input
let marks = 60;
// Marks Input
if (marks >= 33 && marks < 39) {
    console.log("You got D");
} 
else if  (marks >= 40 && marks <=49){
    console.log("You Got C")
}
else if  (marks >= 50 && marks <=59){
    console.log("You Got B")
}
else if  (marks >= 60 && marks <=69){
    console.log("You Got A-")
}
else if  (marks >= 70 && marks <=79){
    console.log("You Got A")
}
else if  (marks >= 80 && marks <=100){
    console.log("You Got A+")
}
else{
    console.log("You Are Failed");
}