const parent1 = document.createElement("div");
const input = document.createElement("input");
const addbtn = document.createElement("button");
const taskplace = parent1.cloneNode();


// coding
//    styling
document.body.style.margin = "8px";
document.body.style.cssText = "display: flex; justify-content: center; align-items: center; flex-direction: column;";
input.setAttribute("type", "text");
input.classList.add("task-name");
input.style.cssText = "width: 200px; height: 25px; font-size: 20px;";
addbtn.textContent = "add task";
addbtn.style.cssText = "width: 70px; border: none; background-color: red; color: white; border-radius: 5px; height: 30px;";
parent1.style.cssText = "background-color: #eee; width: 22vw; height: 7vh; border-radius: 5px; display: flex; flex-direction: row; justify-content: space-evenly; align-items: center;";
taskplace.style.height = "auto";


//    scripting
window.onload = () => {
    input.focus();
}

//appending
parent1.append(input);
parent1.append(addbtn);
document.body.append(parent1);
document.body.append(taskplace);