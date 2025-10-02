// src/index.js
import express from "express";
import prisma from "./db.js";

const app = express();
const port = 3000;

app.use(express.json());

// Rota inicial (teste)
app.get("/", (req, res) => {
  res.send("🚀 API Marketplace rodando!");
});

// ------------------ ROTAS STORE ------------------
// Criar loja (POST)
app.post('/stores', async (req, res) => {
  try {
    const { name, userId } = req.body;
    const store = await prisma.store.create({
      data: { name, userId: Number(userId) }
    });
    res.status(201).json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Listar loja por ID (GET) - inclui user e products
app.get('/stores/:id', async (req, res) => {
  try {
    const store = await prisma.store.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        user: true,       // dono da loja
        products: true    // produtos da loja
      }
    });

    if (!store) return res.status(404).json({ error: 'Loja não encontrada' });
    res.json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});


// Atualizar loja (PUT)
app.put('/stores/:id', async (req, res) => {
  try {
    const { name } = req.body;
    const store = await prisma.store.update({
      where: { id: Number(req.params.id) },
      data: { name }
    });
    res.json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Remover loja (DELETE)
app.delete('/stores/:id', async (req, res) => {
  try {
    await prisma.store.delete({
      where: { id: Number(req.params.id) }
    });
    res.json({ message: 'Loja removida com sucesso!' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ------------------ ROTAS PRODUCT ------------------
// Criar produto (POST)
app.post('/products', async (req, res) => {
  try {
    const { name, price, storeId } = req.body;

    // Cria produto e conecta à loja existente
    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        store: { connect: { id: Number(storeId) } }  // <- corrigido
      }
    });

    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});


// Listar todos os produtos (GET) - inclui store e user
app.get('/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { store: { include: { user: true } } }
    });
    res.json(products);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Atualizar produto (PUT)
app.put('/products/:id', async (req, res) => {
  try {
    const { name, price } = req.body;
    const product = await prisma.product.update({
      where: { id: Number(req.params.id) },
      data: { name, price: Number(price) }
    });
    res.json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Remover produto (DELETE)
app.delete('/products/:id', async (req, res) => {
  try {
    await prisma.product.delete({
      where: { id: Number(req.params.id) }
    });
    res.json({ message: 'Produto removido com sucesso!' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ------------------ ROTAS USER ------------------
// Criar usuário (POST)
app.post('/users', async (req, res) => {
  try {
    const { email, name } = req.body;
    const user = await prisma.user.create({
      data: { email, name }
    });
    res.status(201).json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Listar todos os usuários (GET)
app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Listar usuário por ID (GET)
app.get('/users/:id', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      include: { store: true }
    });
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Atualizar usuário (PUT)
app.put('/users/:id', async (req, res) => {
  try {
    const { email, name } = req.body;
    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { email, name }
    });
    res.json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Remover usuário (DELETE)
app.delete('/users/:id', async (req, res) => {
  try {
    await prisma.user.delete({
      where: { id: Number(req.params.id) }
    });
    res.json({ message: 'Usuário removido com sucesso!' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

