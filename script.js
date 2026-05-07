function welcome(){
   alert('Welcome to my website. I am Thashan, of the B.Tech. CSE -Semester 2 from SAU');
   let name = prompt("What's your name?");
   let course = prompt("Which branch are you in?");
   let continuation;
   if (confirm("Do you wish to continue?")){
    alert("Welcome to FWD");
   }
   else{
    alert("Good Bye!");
   }
}
function studentCheck(){
    let marks = prompt("Enter your marks (out of 100): ");
    if (marks > 100 || marks < 0){
        alert("Incorrect marks entered");
        return;
    }
    if (marks >= 90){
        alert("Excellent marks obtained.");
    }
    else if (marks >= 75 && marks <= 89){
        alert("Very good marks obtained");
    }
    else if (marks >= 50 && marks <= 74){
        alert("Passing marks obtained.");
    }
    else if (marks < 50){
        alert("Needs improvement.");
    }
}
function looptest(){
    function anschk (x, textTrue, textFalse){
        if (x == textTrue){
            alert("Correct Answer");
            return 1;
        }
        else if (x == textFalse){
            alert("Wrong Answer");
            return 0;
        }
        else{
            alert("Invalid answer");
        }
    }
    let choice = prompt("Enter 1 to loop welcome message, enter 2 for mini revision");
    if (choice == 1){
        let n = prompt("How many times do you want to repeat the Welcome message?");
        for (let i = 0; i < n; i++){
            alert("Welcome to CSE 106: FWD's Student Interaction Hub");
        }
    }
    else if (choice == 2){
        let correct = 0;
        let ques1 = prompt("JavaScript is a Mark-up language? Yes/No");
        correct += anschk(ques1,"No","Yes");
        let ques2 = prompt("JavaScript is related to Java? Yes/No");
        correct += anschk(ques2,"No","Yes");
        let ques3 = prompt("CSS stands for Cascading Style Sheets. Yes/No");
        correct += anschk(ques3,"Yes","No");
        alert("Congratulations! You have answered "+correct+" questions correctly.");
    }
}
function bonusAgeChecker(){
    let age = prompt("Enter age");
    if (age > 0 && age < 18){
        alert("Not Eligible to vote");
    }
    else if (age >= 18){
        alert("Eligible to vote");
    }
    else{
        alert("Invalid age entered. Cannot verify eligibility.");
    }
}