const students = [
    {
        "name": "Hermione Granger",
        "actor": "Emma Watson",
        "gender": "female",
        "house": "Gryffindor",
        "wand_core": "dragon heartstring",
        "alive": "yes",
        "img": "0140ootp_hermione.webp"
    },
    {
        "name": "Draco Malfoy",
        "actor": "Tom Felton",
        "gender": "male",
        "house": "Slytherin",
        "wand_core": "unicorn tail-hair",
        "alive": "yes",
        "img": "ce861f8bf4965348a1b7940433e75037.jpg"
    },
    {
        "name": "Harry Potter",
        "actor": "Daniel Radcliffe",
        "gender": "male",
        "house": "Gryffindor",
        "wand_core": "phoenix feather",
        "alive": "yes",
        "img": "a7a7f0beaa5b1b78d5ed0dbeb286ba98.jpg"
    },
    {
        "name": "Ron Weasley",
        "actor": "Rupert Grint",
        "gender": "male",
        "house": "Gryffindor",
        "wand_core": "unicorn tail-hair",
        "alive": "yes",
        "img": "weasley_4.jpg"
    },
    {
        "name": "Ginny Weasley",
        "actor": "Bonnie Wright",
        "gender": "female",
        "house": "Gryffindor",
        "wand_core": "yew",
        "alive": "yes",
        "img": "71159e2e0bc7ab445c1dae36358f3d35.jpg"
    }
];

const input = document.querySelector('input');
const select = document.querySelector('select');
const cardBox = document.querySelector('.cards');

const maxCount = 5;

printStudents(students);

function printStudents(students) {
    cardBox.innerHTML = '';

    students.forEach((item) => {
        cardBox.innerHTML += `
        <div class="card">
            <img src="img/${item.img}" alt="person">
            <div class="info">
                <ul>
                    <li>${item.name}</li>
                    <li>Actor: ${item.actor}</li>
                    <li>Gender: ${item.gender}</li>
                    <li>House: ${item.house}</li>
                    <li>Wand core: ${item.wand_core}</li>
                    <li>Alive: ${item.alive}</li>
                </ul>
            </div>
        </div>
    `
    });
}


function filterStudents() {
    const value = input.value.toLowerCase().trim();
    const houseValue = select.value;

    let newStudents = [];

    students.forEach((item) => {
        const matchName = item.name.toLowerCase().includes(value);
        const matchHouse = houseValue == "" || item.house == houseValue;
        if (matchName && matchHouse) {
            newStudents.push(item);
        }
    });

    printStudents(newStudents);
}

input.oninput = filterStudents;
select.onchange = filterStudents;

filterStudents();