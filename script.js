let certs = JSON.parse(localStorage.getItem("certs")) || [];

// Helper to convert files to Base64 strings for storage
function toBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

async function addCert() {
    const name = document.getElementById("certName").value;
    const desc = document.getElementById("certDesc").value;
    const imgFile = document.getElementById("certImage").files[0];
    const pdfFile = document.getElementById("certFile").files[0];

    if (!name || !desc || !imgFile || !pdfFile) {
        alert("Please provide a name, description, and both files!");
        return;
    }

    // Processing files
    const imageBase64 = await toBase64(imgFile);
    const pdfBase64 = await toBase64(pdfFile);

    const newCert = {
        name: name,
        desc: desc,
        image: imageBase64,
        pdf: pdfBase64
    };

    certs.push(newCert);
    saveData();
    renderCerts();
    
    // Clear the form
    document.getElementById("certName").value = "";
    document.getElementById("certDesc").value = "";
    document.getElementById("certImage").value = "";
    document.getElementById("certFile").value = "";
}

function renderCerts() {
    const container = document.getElementById("certList");
    container.innerHTML = "";

    certs.forEach((cert, index) => {
        const card = document.createElement("div");
        card.className = "cert-card";
        card.innerHTML = `
            <img src="${cert.image}" alt="Badge">
            <h3>${cert.name}</h3>
            <p>${cert.desc}</p>
            <a href="${cert.pdf}" target="_blank" class="view-link">View Certificate</a>
            <div style="margin-top: 15px;">
                <button onclick="deleteCert(${index})" style="background:none; border:none; color:#ef4444; cursor:pointer; font-size:0.7rem;">Remove Item</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function deleteCert(index) {
    if(confirm("Are you sure you want to remove this achievement?")) {
        certs.splice(index, 1);
        saveData();
        renderCerts();
    }
}

function saveData() {
    localStorage.setItem("certs", JSON.stringify(certs));
}

// Initialize the display
renderCerts();

// --- Add this at the bottom of script.js ---

function toggleAdminForm() {
    const content = document.getElementById("adminFormContent");
    const btn = document.querySelector(".admin-toggle-btn");
    
    // This switches the "active" class on and off
    content.classList.toggle("active");
    btn.classList.toggle("active");
}