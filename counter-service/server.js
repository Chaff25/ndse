const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'data', 'counters.json');

app.use(express.json());

const initDataFile = () => {
    if (!fs.existsSync(path.dirname(DATA_FILE))) {
        fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify({}, null, 2));
    }
};

const loadCounters = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return {};
    }
};

const saveCounters = (counters) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(counters, null, 2));
};

initDataFile();

app.get('/counter/:bookId', (req, res) => {
    const { bookId } = req.params;
    const counters = loadCounters();
    const count = counters[bookId] || 0;
    res.json({ bookId, count });
});

app.post('/counter/:bookId/incr', (req, res) => {
    const { bookId } = req.params;
    const counters = loadCounters();
    counters[bookId] = (counters[bookId] || 0) + 1;
    saveCounters(counters);
    res.json({ bookId, count: counters[bookId] });
});

app.listen(PORT, () => {
    console.log(`Counter service running on port ${PORT}`);
});