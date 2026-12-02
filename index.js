const express = require('express');
const repository = require('./repository');
 
const app = express();
 
app.use(express.json());
 
app.get('/movimentacoes', (req, res) => {
    res.json(repository.listar());
});
 
app.get('/movimentacoes/:id', (req, res) => {
    const id = Number(req.params.id);
    const movimentacao = repository.buscarPorId(id);
 
    if (!movimentacao) {
        return res.status(404).json({ mensagem: 'Movimentação não encontrada' });
    }
 
    res.json(movimentacao);
});
 
app.post('/movimentacoes', (req, res) => {
    const dados = req.body;
 
    if (!dados.produto || !dados.tipoMovimentacao ||
        !dados.quantidade || !dados.responsavel) {
        return res.status(400).json({ mensagem: 'Preencha todos os campos' });
    }
 
    if (dados.tipoMovimentacao !== 'E' && dados.tipoMovimentacao !== 'S') {
        return res.status(400).json({ mensagem: 'Tipo de movimentação inválido' });
    }
 
    const novaMovimentacao = repository.cadastrar(dados);
 
    res.status(201).json(novaMovimentacao);
});
 
app.put('/movimentacoes/:id', (req, res) => {
    const id = Number(req.params.id);
    const movimentacao = repository.atualizar(id, req.body);
 
    if (!movimentacao) {
        return res.status(404).json({ mensagem: 'Movimentação não encontrada' });
    }
 
    res.json(movimentacao);
});
 
app.delete('/movimentacoes/:id', (req, res) => {
    const id = Number(req.params.id);
    const resultado = repository.excluir(id);
 
    if (!resultado) {
        return res.status(404).json({ mensagem: 'Movimentação não encontrada' });
    }
 
    res.json({ mensagem: 'Movimentação excluída' });
});
 
app.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000');
});