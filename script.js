const form = document.querySelector('.form');
const inputField = document.querySelector('.input-task');
const taskList = document.querySelector('.task');
const msg = document.querySelector('.msg');
const clearBtn = document.querySelector('.clear-tasks');

form.addEventListener('submit', addTask);

clearBtn.addEventListener('click', clearTasks);

function addTask(e) {
  e.preventDefault();

  const taskName = inputField.value.trim();
  if (taskName === '') {
    alert('Empty task');
    return;
  }

  const li = document.createElement('li');
  li.classList.add('task');
  li.textContent = taskName;

  const icons = document.createElement('div');
  icons.classList.add('icons');
  icons.innerHTML = `
    <a href="#" class="delete">❌</a>
    <a href="#" class="done">✅</a>
  `;

  li.appendChild(icons);
  taskList.appendChild(li);
  inputField.value = '';
  msg.style.display = 'none';
}

function clearTasks(e) {
  e.preventDefault();
  taskList.innerHTML = '';
  msg.style.display = 'block';

}
function removeItem(e){
    if(e.target.classList.contains('remove')){
        e.target.parentElement.parentElement.remove();
    }
    else if (e.target.classList.contains('done')){
        e.target.parentElement.parentElement.style.background = '#2ecc71';
        e.target.parentElement.parentElement.style.color = '#fff';
    }
}
