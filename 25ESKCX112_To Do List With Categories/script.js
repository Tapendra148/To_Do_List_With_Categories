var tasks = [];


var saved = localStorage.getItem("tasks");
if(saved != null){
	tasks = JSON.parse(saved);
}

function addTask(){
	var t = document.getElementById("taskInput").value;
	var c = document.getElementById("catSelect").value;

	if(t == ""){
		alert("type something first");
		return;
	}

	tasks.push({name: t, cat: c, done: false});

	document.getElementById("taskInput").value = "";
	save();
	render();
}

function deleteTask(i){
	tasks.splice(i, 1);
	save();
	render();
}

function completeTask(i){
	if(tasks[i].done == false){
		tasks[i].done = true;
	} else {
		tasks[i].done = false;
	}
	save();
	render();
}

function save(){
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render(){
	var list = document.getElementById("list");
	list.innerHTML = "";

	for(var i=0; i<tasks.length; i++){
		var li = document.createElement("li");
		li.className = tasks[i].cat;

		if(tasks[i].done == true){
			li.className = li.className + " done";
		}

		var span = document.createElement("span");
		span.innerHTML = tasks[i].name + " (" + tasks[i].cat + ")";

		var completeBtn = document.createElement("button");
		if(tasks[i].done == true){
			completeBtn.innerHTML = "Undo";
		} else {
			completeBtn.innerHTML = "Done";
		}
		completeBtn.onclick = completeTask.bind(null, i);

		var deleteBtn = document.createElement("button");
		deleteBtn.innerHTML = "Delete";
		deleteBtn.onclick = deleteTask.bind(null, i);

		li.appendChild(span);
		li.appendChild(completeBtn);
		li.appendChild(deleteBtn);

		list.appendChild(li);
	}
}

render();
