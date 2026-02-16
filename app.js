let todoform = document.getElementById('todoform');
let todocontainer = document.getElementById('todocontainer');
let todoitemControl = document.getElementById('todoitem');
let addtodobtn = document.getElementById('addbtn');
let updatetodobtn = document.getElementById('updatebtn');
let datamsg = document.getElementById('msg');

let todoarr = [];

if (localStorage.getItem('todosArr')) {
    todoarr = JSON.parse(localStorage.getItem('todosArr'));
} else {
    todoarr = [

    ]
}


function uuid() {
    return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c =>
        (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)
    );
}

console.log(uuid());

function showdata() {
    if (todoarr.length === 0) {
        datamsg.style.display = 'block';
        datamsg.innerHTML = `<strong>No Tododata available added YET!!!!!</strong>`;
    } else {
        datamsg.style.display = 'none';
    }
}

function createtodolist(arr) {
    let result = ' <ul class="list-group">';

    arr.forEach((ele) => {
        result += `<li id="${ele.todoid}" class="list-group-item d-flex justify-content-between align-items-center">
                              ${ele.todoitem}
                                <div>
                            <i role="button" onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-success fa-2x"></i>
                            <i role="button" onclick="onRemove(this)" class="fa-solid fa-trash text-danger fa-2x"></i>
                                   
                                </div>
                            </li>

                         
            

                        `;
    });

    result += `</ul>`;
    todocontainer.innerHTML = result;


}
createtodolist(todoarr);

function ontodosubmit(eve) {
    eve.preventDefault();
    let todoobj = {
        todoid: uuid(),
        todoitem: todoitemControl.value
    }
    console.log(todoobj);

    todoform.reset();
    todoarr.unshift(todoobj);
    localStorage.setItem('todosArr', JSON.stringify(todoarr));
    createtodolist(todoarr);
    showdata();

    addtodobtn.classList.remove('d-none');
    updatetodobtn.classList.add('d-none');

    let li = document.createElement('li');
    li.id = todoobj.todoid;

    li.className = 'list-group-item d-flex justify-content-between align-items-center';

    li.innerHTML = `
    <li class="list-group-item d-flex justify-content-between align-items-center">
                              ${todoobj.todoitem}
                                <div>
                            <i role="button" onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-primary fa-2x"></i>
                            <i role="button" onclick="onRemove(this)" class="fa-solid fa-trash text-danger fa-2x"></i>
                                   
                                </div>
                            </li>

                         

    `

    swal({
        title: "ADD",
        text: `New TodoItem ${todoobj.todoitem} Added Successfully!!!`,
        icon: "success",
    });

}

let EditId;
function onEdit(ele) {
    EditId = ele.closest('li').id;
    console.log(EditId);
    let editObj = todoarr.find(t => t.todoid === EditId);
    console.log(editObj);
    todoitemControl.value = editObj.todoitem;

    createtodolist(todoarr);
    addtodobtn.classList.add('d-none');
    updatetodobtn.classList.remove('d-none');


}

function ontodoupdate(eve) {
    eve.preventDefault();

    let getIndex = todoarr.findIndex(t => t.todoid === EditId);

    todoarr[getIndex].todoitem = todoitemControl.value;

    localStorage.setItem('todosArr', JSON.stringify(todoarr));

    createtodolist(todoarr);
    todoform.reset();
    showdata();


    swal({
        title: "UPDATED",
        text: `New TodoItem UPDATED Successfully!!!`,
        icon: "success",
    });

}

function onRemove(ele) {
    let getconfirm = confirm('are you sure delete item successfully!!!');

    if (getconfirm) {
        let removeID = ele.closest('li').id;
        console.log(removeID);

        let getIndex = todoarr.findIndex(t => t.todoid === removeID);

        console.log(getIndex);

        todoarr.splice(getIndex, 1)
        ele.closest('li').remove();
        showdata();
        localStorage.setItem('todosArr', JSON.stringify(todoarr));
        swal({
            title: "DELETE",
            text: `New TodoItem ${removeID} UPDATED Successfully!!!`,
            icon: "error",
        });

    }


}

todoform.addEventListener('submit', ontodosubmit)
updatetodobtn.addEventListener('click', ontodoupdate)




