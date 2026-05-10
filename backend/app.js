const express = require('express');
const cors = require('cors'); // Permite frontend acessar o backend
const dotenv = require('dotenv'); // Ler os dados do env
const { createClient } = require('@supabase/supabase-js');

dotenv.config();

const app = express();

app.use(cors())
app.use(express.json()); // leitura no formato json

// Conexão com o banco de dados
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

// Pegar dados da tabela jogos
app.get('/jogos', async(req, res) =>{
    const{data, error} = await supabase
    .from('jogos')
    .select("*");

    if(error){
        return res.status(500).json(error);
    }

    // Resposta de sucesso: codigo 201 siginifica "Criado com sucesso"
    res.status(201).json(data);
});

// Inserir no banco de dados
app.post('/jogos', async(req,res)=>{
    const{nome, plataforma, status} = req.body;

    const{data, error} = await supabase
    .from('jogos')
    .insert([
        {
            nome,
            plataforma,
            status
        }
    ])

    if(error){
        console.log(error);
        return res.status(500).json(error);
    }

    res.json(data);
});

// Deletar jogo.
app.delete('/jogos/:id', async(req,res)=>{
    const {id} = req.params;

    const{data, error} = await supabase
    .from('jogos')
    .delete()
    .eq('id', id);

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);
});

app.patch('/jogos/:id', async(req,res)=>{
    const{id} = req.params;

    const {status} = req.body;

    const{data, error} = await supabase
    .from('jogos')
    .update({status})
    .eq('id', id);

    if(error) {
        return res.status(500).json(error);
    }

    res.json(data);
})


app.listen(3000, ()=>{
    console.log("Servidor rodando na porta 3000!")
})