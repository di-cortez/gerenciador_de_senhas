const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const passwordRoutes = require('./routes/passwords');

const app = express();
const PORT = 3031;

app.use((req, res, next) => {
    console.log(`[DEBUG] Req: ${req.method} ${req.url}`); // Log para ajudar
    next();
});
// midleware
app.use(cors({
    // Permite conexões da origem do Vite (geralmente 5173) ou 3000
    // O asterisco '*' libera para todo mundo (útil para desenvolvimento)
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json()); // permite json no corpo (body)

app.use('/auth', authRoutes);
app.use('/senhas', passwordRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: 'Rota inexistente',
        message: 'URL incorreta'
    })
});


app.listen(PORT, () => {
    console.log(`Servidor Backend rodando em http://localhost:${PORT}`);
});
