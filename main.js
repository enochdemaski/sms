const prompt = require("prompt-sync")()

const subject = ["english", "mathes", "biology", "physics", "chemistry"]

const studentRegister = []

// GETS STUDENTS DETAILS
function getPersonalDetails (){
     console.log("____________ Get Student Details __________________")
    let name = prompt("Enter Name: ")
    let id = Number(prompt("Enter Id: "))
    let age = prompt("Enter Age: ")

    return {
       name: name,
        id :id,
        age : age
    }
}

// GETS STUDENTS SCORE FOR EACH SUBJECT
function getScore(){
    console.log("____________ Get Student Scores __________________")
    let scores = []
    let maxScore = 100
        for(let i = 0; i < subject.length; i++){
          while(true){
            let scoreInput = prompt(`Enter ${subject[i]} score: `)
            if(scoreInput === ""){
                console.log("")
                console.log("You cant enter an empty field")
                continue
            }

            score = Number(scoreInput)

            if(Number.isNaN(score)){
                console.log("")
                console.log("Please Enter a number")
                continue
            }

            if(score <= maxScore && score > 0){
                scores.push(score)
                break
            }else{
                console.log("Invalid Score")
                console.log("Scores must be from 1 - 100. Negative numbers (-1 to _100) are not valid numbers")
            }
          }       
    }
     return scores
}

  

function subjectRemark(status){
    let subjectPass = 0
    let subjectfail = 0

  for(let subjectscore of status){
      if(subjectscore >= 70){
        subjectPass += 1
    }else{
        subjectfail += 1
    }
  }
    return {
        subjectPass,
        subjectfail
    }
}

// CALCULATES SCORES TO GET TOTAL SCORE
function calculateTotal(scores){
    let total = 0
    for(let score of scores){
        total = total + score
    }

    return total
}

// GETS AVERAGE SCORE OF EACH STUDENT
function calculateAverage(total){
    let averagescore = total / subject.length

    return averagescore
}


// GETS REMARKS

function getRemark(average){
    let remark 
    if(average >= 70){
        remark = "Pass"
    }else{
        remark = "Fail"
    }

    return remark
}

function getClassStatistics(){
    let numOfStuPass = 0
    let numOfStuFail = 0
    let highestAverage = 0
    let bestStudent = ""

    for(let student of studentRegister){
        if(student.remark === "Pass"){
            numOfStuPass += 1
        }else{
            numOfStuFail += 1
        }

          if(student.average > highestAverage){
            highestAverage = student.average
            bestStudent = student.name
        }
    }
      
    return{
        totalStudent : studentRegister.length,
        numOfStuPass,
        numOfStuFail,
        averageScore : highestAverage,
        studentName : bestStudent
    }
}



// GIVES THE FUNCTION THE STUDENT TO DISPLAY (THIS IS ALSO A DISPLAY LOOP)
function displayStudents(student){
        for(let items in student){
            console.log(`Student ${items} : ${student[items]}`)
        }

        console.log(`Subject Passed: ${student.status.subjectPass}`)
        console.log(`Subject Fail: ${student.status.subjectfail}`)
        console.log("")
    


    // DISPLAYS THE ENTIRE CLASS REGISTER
    // for(let i = 0; i < studentRegister.length; i++){
    //     let student = studentRegister[i]
    //     for(let items in student){
    //         console.log(`Student ${items} : ${student[items]}`)
    //     }
    //       console.log("")
    // }

}



let option = "y"

while(option === "y"){
    // STORES EACH DETAIL OBTAINED IN VARIABLES
    let personalDetails = getPersonalDetails()
    let eachScore = getScore()
    let subjectStatus = subjectRemark(eachScore)
    let totalScore = calculateTotal(eachScore)
    let averageScore = calculateAverage(totalScore)
    let remarks = getRemark(averageScore)

    // CREATE PROFILES FOR EACH STUDENT
    function createStudentProfile(personal, scores, totalScores, averageScores, remark){
        let studentDetails = {
            name :personalDetails.name,
            id : personalDetails.id,
            age : personalDetails.age,
            score : eachScore,
            status : subjectStatus,
            total : totalScore,
            average : averageScore,
            remark : remarks,

        }

        return studentDetails
    }

    let studentProfile = createStudentProfile(
        personalDetails,
        eachScore,
        eachScore,
        totalScore,
        averageScore,
        remarks
    )

    studentRegister.push(studentProfile)
    console.log("")
    displayStudents(studentProfile)
    console.log("")
    option = prompt("Another Student (y/n): ")
    console.log("")
 
}

console.log("______________ Class Statistics _______________")
   let classStats = getClassStatistics()
    console.log("Number Of Student: " + classStats.totalStudent)
    console.log("Number Of Student Who Pass: " + classStats.numOfStuPass)
    console.log("Number Of Student Who Failed: " + classStats.numOfStuFail)
    console.log("Highest Average Is: " + classStats.averageScore)
    console.log("The best student is: " + classStats.studentName)


console.log("")

function searchStudents(){
    let attempt = 1
    while(attempt <= 3){
        let studentId = Number(prompt("Search Student By Id: "))
    let found = false
    for(let student of studentRegister){
        if(student.id === studentId){
            found = true
            console.log(`${student.name} Is Found`)
            break
        }
    }
    if(found === true){
        break
    }

    if(found === false && attempt === 3){
             console.log(`Search Failed. Student Not Found`)
        }
        attempt++
    }
   
}

searchStudents()