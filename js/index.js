function loadContacts() {
    fetch('http://www.raydelto.org/agenda.php')
        .then(response => response.json())
        .then(response => {
            const tbody = document.getElementById("tbody");
            tbody.innerHTML = '' 
            response.reverse(); // Voltié el array, para que al hacer el post, verlo de primero

            let rowsHtml = '';
            response.forEach(element => {
                let name = element.nombre ? `<td>${element.nombre}</td>` : `<td></td>`;
                let lastName = element.apellido ? `<td>${element.apellido}</td>` : `<td></td>`;
                let phone = element.telefono ? `<td>${element.telefono}</td>` : `<td></td>`;
                
                rowsHtml += `<tr>${name + lastName + phone}</tr>`;
            });
            tbody.innerHTML = rowsHtml;
        })
        .catch(err => alert(err.message));
}

var form = document.getElementById('formContact');
form.addEventListener("submit", function(e){
    e.preventDefault();

    const formData = new FormData(form);
    const formObject = Object.fromEntries(formData.entries());

    addContacts(formObject)
});

function addContacts(data) {
    fetch('http://www.raydelto.org/agenda.php', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
        
    })
    .then(response => {
        if(response.ok){
            form.reset();
            loadContacts();
            toggleForm();
        }
        else{
            alert("No se pudieron enviar los datos.")
        }
    })
    .catch(err => alert("Error en el servidor"));
}


// Metodos para mostrar o ocultar los contenedores
function toggleForm() {
    document.getElementById('formContainer').classList.toggle('hidden');
}

function toggleList() {
    document.getElementById('contactList').classList.toggle('hidden');
}