const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const jwksRsa = require("jwks-rsa");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// 🎟️ The wristband checker
const client = jwksRsa({
  jwksUri: "http://keycloak:8080/realms/notes-app/protocol/openid-connect/certs"
});

function getKey(header, callback) {
  client.getSigningKey(header.kid, (err, key) => {
    const signingKey = key.getPublicKey();
    callback(null, signingKey);
  });
}

// 🚪 The door guard
function checkWristband(req, res, next) {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "No wristband!" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, getKey, {
    algorithms: ["RS256"],
    issuer: "http://localhost:8080/realms/notes-app"
  }, (err, decoded) => {

    if (err) {
      return res.status(401).json({ error: "Invalid wristband!" });
    }

    req.user = decoded;
    next();

  });

}

let notes = [
  { id: 1, title: "Notes for Docker and Keycloak" },
  { id: 2, title: "Hello World" },
  { id: 3, title: "How to use Keycloak with Docker" }
];

// 🚪 Guard is now on the door!
app.get("/notes", checkWristband, (req, res) => {
  res.json(notes);
});

app.post("/notes", checkWristband, (req, res) => {
  const newNote = {
    id: notes.length + 1,
    title: req.body.title
  };
  notes.push(newNote);
  res.status(201).json(newNote);
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});