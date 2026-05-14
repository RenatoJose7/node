console.log("Olá mundo")
let nome = "Maria"
console.log(nome+" meu amorzaoo")

const fs = require('fs')
const { cursorTo } = require('readline')

fs.writeFileSync(
    "mensagem.txt",
    "Criei um bloco de notas com node.js"
)
console.log("Arquivo criado com sucesso")

const eu = {
    Nome: "Renato",
    Turma: "3°A",
    Curso: "Técnico de Desenvolvimento de Sistemas",
    FilmeFavorito: "",
}
// 
fs.writeFileSync(
    "eu.json",
    JSON.stringify(eu)
    
)
console.log("Arquivo criado com sucesso")


const informacoes = {
    Nome: "Renato José",
    idade: "17",
    Telefone: "11 994050972",
    email: "renatojoseflp@gmail.com"
}

fs.writeFileSync(
    "informacoes.json",
    JSON.stringify(informacoes)
)

// Instalar biblioteca word

const {
    Document,
    Packer,
    Paragraph,
    TextRun
} = require("docx")



// Criando documento word
const doc = new Document ({
    sections: [{
        properties: {},
        // Filhos da seção - Funciona como o body
        // Textos, tabelas, imagens etc.
        children: [
            new Paragraph({ // 1° Parágrafo
                children: [
                new TextRun("Arquivo Word")
                ]
            }),
            new Paragraph({
                children: [
                    new TextRun("Textos importantes")
                ]

            })
        ]
    }]
})

Packer.toBuffer(doc)
.then((buffer) => {
    fs.writeFileSync (
        "relatorio.docx",
        buffer
    )
    console.log("O arquivo word foi criado")
})