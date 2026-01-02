// Tabela de emoji
const tabela = {
    "A":"🍎","Á":"🌺","Â":"🦅","À":"🏰","Ã":"🌋",
    "B":"🐝","C":"🐈","Ç":"🥐","D":"🐬","E":"🦊",
    "É":"🎉","Ê":"🧩","F":"🍟","G":"🦒","H":"🏠",
    "I":"🍦","Í":"🔥","Î":"🏹","Ì":"⚓","J":"🧃",
    "K":"🎋","L":"🦁","M":"🌙","N":"🎶","Ñ":"🪅",
    "O":"🍊","Ó":"🌟","Ô":"🎧","Õ":"🌫️","P":"🐼",
    "Q":"❓","R":"🌈","S":"🐍","T":"🌴","U":"☂️",
    "Ú":"🦄","Û":"🛡️","Ù":"🏔️","V":"🎻","W":"🌊",
    "X":"❌","Y":"🧊","Ý":"🛸","Z":"🦓"
};

// Tabela reversa
const reverso = {};
for (let letra in tabela) {
    reverso[tabela[letra]] = letra;
}

function processar() {
    const modo = document.getElementById("modo").value;
    const entrada = document.getElementById("entrada").value;
    let saida = "";

    if (modo === "codificar") {
        const texto = entrada.toUpperCase();
        for (let char of texto) {
            saida += tabela[char] || char;
        }
    } else {
        let i = 0;
        while (i < entrada.length) {
            let encontrou = false;
            for (let emoji in reverso) {
                if (entrada.startsWith(emoji, i)) {
                    saida += reverso[emoji];
                    i += emoji.length;
                    encontrou = true;
                    break;
                }
            }
            if (!encontrou) {
                saida += entrada[i];
                i++;
            }
        }
    }

    document.getElementById("resultado").textContent = saida;
}

// Botão copiar
document.getElementById("copyBtn").onclick = () => {
    const texto = document.getElementById("resultado").textContent;
    navigator.clipboard.writeText(texto);
};

// Download TXT
document.getElementById("downloadBtn").onclick = () => {
    const texto = document.getElementById("resultado").textContent;
    const blob = new Blob([texto], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mensagem.txt";
    a.click();
};

// Compartilhar no WhatsApp
document.getElementById("shareBtn").onclick = () => {
    const texto = document.getElementById("resultado").textContent;
    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`);
};

// Modo Dark
document.getElementById("toggleDark").onclick = () => {
    document.body.classList.toggle("dark");
};

// PWA service worker
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js");
}