import express from 'express';
import { welcomeService } from './services/welcome.service.js';

// Env
const port = process.env.PORT ?? 8080;

// Création d'une WebAPI
const app = express();
app.use(express.json());

// Routing
app.get('/', (req, res) => {

    res.json({ message: 'Bienvenue !' });
})

app.get('/welcome/:firstname/:lastname', (req, res) => {
    const { firstname, lastname } = req.params;
    const message = welcomeService.getWelcomeMessage(firstname, lastname);

    res.json({ message });
})

// Démarrer l'app
app.listen(port, () => {
    console.log(`Web API is running on port ${port}`);
})