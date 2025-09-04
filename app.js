let userInput = document.getElementById("user-input")
let message = document.getElementById("message")
let ulEl = document.getElementById("ulEl")

let addButton = document.getElementById("add-but")
let editItem;

function add(){

    if(userInput.value === ""){
        message.innerHTML = "Input Field Empty!"
        message.style.color = "red"
        message.style.fontSize = "1.5rem"
    }else{

        let li = document.createElement("li")
        let liTextNode = document.createTextNode(userInput.value)
        
        let deleteButton = document.createElement("button")
        let buttText = document.createTextNode("Delete")
        deleteButton.appendChild(buttText)
        deleteButton.setAttribute("onClick" , "remove(this)")

    let editButton = document.createElement("button")
    let editButtonText = document.createTextNode("Edit")
    editButton.setAttribute("onClick", "edit(this)")
    editButton.appendChild(editButtonText)

    li.appendChild(liTextNode)
    li.appendChild(deleteButton)
    li.appendChild(editButton)
    ulEl.appendChild(li)
    userInput.value = ""
}
}


function remove(targetElement){
    let li = targetElement.parentNode
    let ul = targetElement.parentNode.parentNode
    ul.removeChild(li)    
    
    
}
function edit(receive){
    let preSiblings = receive.previousSibling.previousSibling.nodeValue
    userInput.value = preSiblings

    addButton.innerHTML = "Save"
    addButton.setAttribute("onClick" , "save()")
    editItem = receive
}

function save(){
    if(userInput.value=== ""){
        message.innerHTML = "Input Field Empty!"
        message.style.color = "red"
        message.style.fontSize = "1.5rem"
    }else{

        editItem.previousSibling.previousSibling.nodeValue = userInput.value
        
        addButton.innerHTML = "Add"
        addButton.setAttribute("onClick", "add()")
        
        userInput.value = ""
        
    }
}