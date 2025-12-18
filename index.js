const express = require('express');

const app = express();

app.get('/welcome/:username', (req, res) => {
  const username = req.params.username;
  const role = req.query.role;

  if (role) {
    res.send(`Welcome ${username}, your role is ${role}`);
  } else {
    res.send(`Welcome ${username}`);
  }
});

app.listen(4000);
console.log('Server is running on port 4000');