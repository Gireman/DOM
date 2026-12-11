const body = document.querySelector('body')
const btnSwitchTheme = document.querySelector('.theme-switch')

const schet = document.querySelector('.schet')
const schetText = document.querySelector('.schet-text')

const taskInput = document.querySelector('.task-input')
const taskAdd = document.querySelector('.task-add')
const taskList = document.querySelector('.task-list')
const createTaskItem = document.querySelector('li')
const taskDelete = document.querySelector('.delete')

const fruitsInput = document.querySelector('.search')

const selectableItems = document.querySelectorAll('.selectable-list li');
const selectedOutput = document.querySelector('.selected-output');

const form = document.querySelector('.validation-form');
const nameInput = document.querySelector('.name-input');
const emailInput = document.querySelector('.email-input');
const nameError = document.querySelector('.name-error');
const emailError = document.querySelector('.email-error');
const successMessage = document.querySelector('.success-message');

let i = 0;

function changeTheme() {
    if (body.classList == 'dark-theme') {
        body.classList.remove(body.classList)
    } else {
        body.classList.add('dark-theme')
    }
}

btnSwitchTheme.onclick = () => changeTheme()

function changeSchetText() {
    schetText.innerHTML = `${schet.value.length}/100`
    if (schet.value.length > 100) schetText.style.color = '#ff0000'
    else schetText.style.color = ''
}

schet.oninput = () => changeSchetText()

function addListItem() {
    if (taskInput.value.length) {
        taskList.insertAdjacentHTML('beforeend', `<li class="task-${i}">${taskInput.value} <button class="delete" onclick="deleteListItem(${i})">Удалить</button></li>`)
        i++
    }
}

function deleteListItem(j) {
    document.querySelector(`.task-${j}`).remove()
}

taskAdd.onclick = () => addListItem()

function searchFruits() {
    const query = fruitsInput.value.toLowerCase();

    for (let i = 0; i < 6; i++) {
        const item = document.querySelector(`.item-${i + 1}`);
        const text = item.textContent.toLowerCase();

        item.hidden = !text.includes(query);
    }
}

fruitsInput.oninput = searchFruits

selectableItems.forEach(item => {
    item.onclick = () => {
        selectableItems.forEach(el => el.classList.remove('active'));
        item.classList.add('active');

        selectedOutput.textContent = item.textContent;
    }
});


form.addEventListener('submit', (event) => {
    event.preventDefault();
    nameError.textContent = '';
    emailError.textContent = '';
    successMessage.textContent = '';

    let isValid = true;

    if (nameInput.value.trim() === '') {
        nameError.textContent = 'Введите имя';
        isValid = false;
    }

    const emailValue = emailInput.value.trim();
    if (!emailValue.includes('@') || !emailValue.includes('.')) {
        emailError.textContent = 'Email должен содержать @ и точку';
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = 'Успешно';
        form.reset();
    }
});