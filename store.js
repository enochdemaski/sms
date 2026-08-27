// ______________________________________________________________ ADMIN PORTAL _______________________________________________________________
console.log("")

const prompt = require("prompt-sync")()

let store = []

function storeFood(){
    let foodInput = prompt(`Enter Food : `)
    let foodPrice = prompt("Enter food Price: ")

    let foodName = {
        food_Name : foodInput,
        food_Price : foodPrice
    }
    store.push(foodName)
  
    return store
}


function displayItems(){
    for(let items of store){
        console.log("___________ FOOD DETAILS _____________")
        for(let storeItems in items){
            console.log(storeItems + " : " + items[storeItems])
        }
    }
}

let option = "y"
while(option === "y"){
    let name = storeFood()
    option = prompt("Another Food (y / n): ")
}

console.log("____________________________________________ FOOD MENU _____________________________________________________")
displayItems()

console.log("____________________________________________ SEARCH FOOD _____________________________________________________")

function searchFood(){
    let isAvailable = false
        while(true){
            let foodName = prompt("Search Food Name: ")
        for(let foodItems of store){
                if(foodItems.food_Name === foodName.toLowerCase()){
                isAvailable = true
                break
            }
            
        } 
            if(isAvailable){
                console.log(`${foodName} is available`)
                break
            }else{
                console.log(`${foodName} is not available`)
            }
    }
             
}
searchFood()

/*
_____________________________________________________________________________________________________________________________________________
_______________________________________________________ CUSTOMERS ORDER AND RECIEPT. ________________________________________________________
_____________________________________________________________________________________________________________________________________________
*/

    console.log("_______________________________________________________ CUSTOMERS ORDER AND RECIEPT. ________________________________________________________")

        let register = []

        function customersDetail(){
            let cusName = prompt("Enter your name: ")
            let cusAddress = prompt("Enter your Address: ")
            let product = prompt("Enter The Product you want: ")
            let qty = Number(prompt("Enter Quantity: "))

            return {
                customerName : cusName,
                address : cusAddress,
                product : product,
                quantity : qty
            }
        }



        let order = "o"
        while(order === "o"){
            let customersInfo = customersDetail()

            register.push(customersInfo)
            console.log("")
            order = prompt("Another Customer? (o / n): ")
        }

        for(let cusDetails of register){
                for(let details in cusDetails){
                    console.log(details + " : " + cusDetails[details])
                }
            }