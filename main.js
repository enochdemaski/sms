const prompt = require("prompt-sync")()

const subject = ["english", "mathes", "biology", "physics", "chemistry"]

let studentDetails = []

let classSize = 0
let  total_passed_student = 0
 
function get_details(){

    let total = 0
    let average = 5
    let subjectPass = 0
    let subjectFail = 0

    console.log("_____________________________ GET STUDENT DETAILS _______________________________________________")
    console.log("")
    let studentProfile = {}
    let scores = []
    let totals = []
    let aver = []
    let subPass = []
    let subFail = []

    let name = prompt("Enter Name: ")
    let id = prompt("Enter Id: ")
    let age = prompt("Enter Age: ")

    for (let i = 0; i < subject.length; i++){
        let score = Number(prompt(`Enter ${subject[i]} Score: `))
        scores.push(score)
        total = total + score
        totals.push(total)

        if(score >= 70){
            subjectPass += 1
        }else{
            subjectFail += 1
        }
    }

    let averages =  total / average
    aver.push(averages)
    if(averages > 74){
        remark = "Pass"
    }else{
        remark = "Fail"
    }

    studentProfile["name"] = name
    studentProfile["id"] = id
    studentProfile["age"] = age
    studentProfile["scores"] = scores
    studentProfile["total"] = total
    studentProfile["average"] = averages
    studentProfile["remark"] = remark
    studentProfile["subPass"] = subjectPass
    studentProfile["subFail"] = subjectFail

      
    studentDetails.push(studentProfile)
    return  name, id, age, scores, studentDetails, studentProfile
}

console.log("")

function displayDetails(){
        for(let i = 0; i < studentDetails.length; i++){
        console.log("")
        let student = studentDetails[i]
        for(let item in student){
        console.log(item, " : ", student[item])
        }
    }
}


// function stats(){
//     console.log(`You Passed ${subjectPass} subject(s)`)
//     console.log(`You Failed ${subjectFail} subject(s)`)
// }





let option = "y"
while(option === "y"){
    get_details()
    console.log("")
    option = prompt("Do Want To Register Another Student (y/n): ") 
}
displayDetails()
// stats()
