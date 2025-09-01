// PINEDA, Eldrin Josh P. | WD - 302

const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('My New App!');
});

// Parameters
app.get('/api/heroes', (req, res) => {
    res.send([
        'Superman', 'Iron Man', 'Batman', 'Hulk'
    ]);
})

// Single Parameters
app.get('/api/heroes/:id', (req, res) => {
    res.send(req.params.id);
});

// Multi Parametes
app.get('/api/heroes/:title/:publisher', (req, res) => {
    res.send(req.params);
})

// Query
app.get('/api/heroes/:title/:publisher', (req, res) => {
    res.send([req.params, req.query]);
});

app.listen(3000, () => console.log('Listening on port 3000'));
