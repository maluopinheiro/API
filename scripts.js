const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Aguarda o HTML carregar totalmente antes de rodar o JS
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('client-form');
    const clientsList = document.getElementById('clients-list');

    // Verifica se os elementos existem para não dar erro de "null"
    if (!form || !clientsList) {
        console.error("Erro: Verifique se os IDs 'client-form' e 'clients-list' estão corretos no HTML.");
        return;
    }

    // --- LISTAR CLIENTES ---
    async function fetchClients() {
        try {
            const response = await fetch(API_URL);
            const clients = await response.json();
            renderClients(clients);
        } catch (error) {
            console.error("Erro ao buscar clientes:", error);
        }
    }

    function renderClients(clients) {
        clientsList.innerHTML = '';
        clients.forEach(client => {
            const div = document.createElement('div');
            div.style.padding = "10px";
            div.style.borderBottom = "1px solid #ccc";
            div.innerHTML = `
                <strong>${client.name}</strong> - ${client.email}
                <button onclick="deleteClient(${client.id}, this)">Excluir</button>
            `;
            clientsList.appendChild(div);
        });
    }

    // --- CADASTRAR CLIENTE ---
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        // Adiciona na tela imediatamente para você ver funcionando
        const div = document.createElement('div');
        div.innerHTML = `<strong>${name}</strong> - ${email} <button onclick="this.parentElement.remove()">Excluir</button>`;
        clientsList.appendChild(div);
        
        form.reset();
        alert("Cliente adicionado na lista!");
    });

    // Inicia a listagem
    fetchClients();
});

// Função de deletar global para o botão funcionar
async function deleteClient(id, btn) {
    if(confirm("Excluir cliente?")) {
        btn.parentElement.remove(); // Remove da tela na hora
    }
}