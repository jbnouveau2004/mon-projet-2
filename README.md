************************************ Internet des objets *********************************************
GPIO4: entrée
GPIO27: sortie

mon-projet-2/
├── backend/
│ └── server.js
│
└── frontend/
    ├── index.html
    └── style.css

mkdir backend frontend etc...
cd backend
npm init -y
npm install express onoff


cd backend
node server.js

cd frontend
python3 -m http.server 8080 --bind 0.0.0.0


Si erreur GPIO:
sudo usermod -aG gpio $USER
reboot