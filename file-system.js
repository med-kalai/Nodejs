const fs = require('fs');

// 1️⃣ Créer le fichier welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node');

// 2️⃣ Lire le fichier welcome.txt
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log(data);
