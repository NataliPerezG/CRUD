const form = document.querySelector('form');
const name = document.querySelector('input[type=text]')
const email = document.querySelector('input[type=email]')
const table = document.querySelector('tbody');
const template = document.querySelector('#template-row').content;
const fragment = document.createDocumentFragment();

const dialog = document.querySelector('dialog');
const closeModal = document.querySelector('.close')

const data = JSON.parse(localStorage.getItem('userData')) || [];

form.addEventListener('submit', e => {

    e.preventDefault();

    const userName = name.value;
    const userEmail = email.value;

    if (userName && userEmail) {

        const user = { userName, userEmail }
        data.push(user)
        setLocalStorage()
        renderTable()
        form.reset()

    } else {
        dialog.showModal()
    }
})

closeModal.addEventListener('click', e => {
    dialog.close()
})

const setLocalStorage = () => {
    localStorage.setItem('userData', JSON.stringify(data));
}

const renderTable = () => {

    table.innerHTML = '';

    data.forEach((user, index) => {
        const clone = template.cloneNode(true);
        clone.querySelector('.td-name').textContent = user.userName;
        clone.querySelector('.td-email').textContent = user.userEmail;

        const edit = clone.querySelector('.edit')
        edit.addEventListener('click', e => {
            editUser(index)
        });

        const delet = clone.querySelector('.delete')
        delet.addEventListener('click', e => {
            deleteUser(index)
        });

        fragment.append(clone)
    })

    table.append(fragment);
}

renderTable()

const editUser = (index) => {
    name.value = data[index].userName;
    email.value = data[index].userEmail;
    data.splice(index, 1)
    setLocalStorage()
    renderTable()
}

const deleteUser = (index) => {
    console.log(data[index]);
    data.splice(index, 1);
    setLocalStorage();
    renderTable()
}