const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (!weight || !height || weight <= 0 || height <= 0) {
        return res.send(`<h2>Invalid input! Please enter positive numbers.</h2><a href="/">Try again</a>`);
    }

    const bmi = weight / (height * height);
    let category = '';
    let color = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#00bfff'; 
    } else if (bmi < 24.9) {
        category = 'Normal';
        color = '#00ff7f'; 
    } else if (bmi < 29.9) {
        category = 'Overweight';
        color = '#ffeb3b'; 
    } else {
        category = 'Obese';
        color = '#ff4500'; 
    }

    res.send(`
    <html>
    <head>
        <link rel="stylesheet" href="/style.css">
        <title>BMI Result</title>
    </head>
    <body>
        <div class="wrapper">
            <div class="bmi-card">
                <h1>Your BMI Result</h1>
                <p><strong>BMI:</strong> ${bmi.toFixed(2)}</p>
                <p style="color:${color}; font-size:20px;"><strong>Category:</strong> ${category}</p>
                <a href="/" class="btn">Calculate Again</a>
            </div>
        </div>
    </body>
    </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
