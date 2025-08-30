import express from 'express';

const app = express();
app.use(express.json());

app.get('/', (_, res) => {
    res.json({ message: 'hello' });
});

app.listen(8000, () =>
    console.log(`app is listening on http://localhost:8000`)
);
