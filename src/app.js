const form = document.querySelector('.form');
const change = document.querySelector('.change');
const parrentOfClients = document.querySelector('.parrentOfClients');
const parentOfParametres = document.querySelector('.parentOfParametres');
const parentofproperty = document.querySelector('.parentofproperty');

let contactsArray = []
form.addEventListener('click', event => {
    const children = [...form.children];

    if (event.target.classList[0] === "add") {
        contactsArray.push({
            name: children[0].value,
            surname: children[1].value,
            tel: children[2].value,
            email: children[3].value
        });
        localStorage.setItem("contacts", JSON.stringify(contactsArray));
        children.forEach(el => {
            el.value = '';
        });
    }
},);

let btnsToPush = [];

change.addEventListener('click', event => {
    let arrayContacts = JSON.parse(localStorage.getItem("contacts"));
    let id = 0;
    arrayContacts.forEach(btn => {
        btnsToPush.push(`<button type="button">change ${btn.name}</button>`);
    });
    parrentOfClients.innerHTML = btnsToPush.join('');
    parrentOfClients.addEventListener('click', eventInside => {
        let arrayOfParametres = [];
        arrayContacts.forEach(contact => {
            if (`change ${contact.name}` === eventInside.target.textContent) {
                id = arrayContacts.indexOf(contact);
                parrentOfClients.innerHTML = '';
                
                arrayOfParametres.push(`<button type="button">change name</button><button type="button">change surname</button><button type="button">change telephone</button><button type="button">change email</button>`);

            }
        });
        let arrayProperty = [];
        parentOfParametres.innerHTML = arrayOfParametres.join('');
        parentOfParametres.addEventListener('click', event => {
            if (event.target.textContent === 'change name') {
                arrayProperty.push(`<input name="changeName" type="text" placeholder="name"><button type="button">submit</button>`);
            } else if (event.target.textContent === 'change surname') {
                arrayProperty.push(`<input name="changeSurname" type="text" placeholder="surname"><button type="button">submit</button>`);
            } else if (event.target.textContent === 'change telephone') {
                arrayProperty.push(`<input name="changeTel" type="text" placeholder="telephone"><button type="button">submit</button>`);
            } else if (event.target.textContent === 'change email') {
                arrayProperty.push(`<input name="changeEmail" type="text" placeholder="email"><button type="button">submit</button>`);
            }
            parentofproperty.innerHTML = arrayProperty.join('');
        });
        parentofproperty.addEventListener('click', event => {
            localStorage.removeItem("contacts");
            if (event.target.name === 'changeName') {
                event.target.addEventListener('blur', event => {
                    arrayContacts[id].name = event.target.value;
                });
            } else if (event.target.name === 'changeSurname') {
                event.target.addEventListener('blur', event => {
                    arrayContacts[id].surname = event.target.value;
                });

            } else if (event.target.name === 'changeTel') {
                event.target.addEventListener('blur', event => {
                    arrayContacts[id].tel = event.target.value;
                });
                
            } else if (event.target.name === 'changeEmail') {
                event.target.addEventListener('blur', event => {
                    arrayContacts[id].email = event.target.value;
                });                
            }
            if (event.target.textContent === "submit") {
                localStorage.setItem("contacts", JSON.stringify(arrayContacts));
                parentOfParametres.innerHTML = '';
                parrentOfClients.innerHTML = '';
                parentofproperty.innerHTML = 'succesfully chenged!';
            }
        })
    })
});