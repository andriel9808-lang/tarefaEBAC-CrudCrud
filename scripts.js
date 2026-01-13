const API_URL = 'https://crudcrud.com/api/7d573599db4c4536a25340a01fc9b677/clients';

const form = document.getElementById('client-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const clientList = document.getElementById('client-list');

document.addEventListener('DOMContentLoaded', getClients);

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const client = {
        name: nameInput.value,
        email: emailInput.value
    };

    createClient(client);
});

function getClients() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            clientList.innerHTML = '';

            data.forEach(client => {
                const li = document.createElement('li');
                li.innerHTML = `
            <span>${client.name} - ${client.email}</span>
            <button onclick="deleteClient('${client._id}')">Excluir</button>
            `;
                clientList.appendChild(li);

            });
        })
        .catch(error => {
            console.log('Erro ao buscar clientes:', error);
        });
}
function createClient(client) {
    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(client)
    })
        .then(() => {
            form.reset();
            getClients();
        })
        .catch(error => {
            console.log('Erro ao cadastrar cliente:', error);
        });
}

function deleteClient(id) {
    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
        .then(() => {
            getClients();
        })
        .catch(error => {
            console.log('Erro ao excluir cliente:', error);
        });
}