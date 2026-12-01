import { useState } from 'react'

const API_URL = 'http://localhost:3000/api/filmes'

const formularioInicial = {
  nome: '',
  genero: '',
  duracao: '',
}

function Formulario({ onFilmeAdicionado }) {
  const [formulario, setFormulario] = useState(formularioInicial)
  const [erroForm, setErroForm] = useState('')
  const [enviando, setEnviando] = useState(false)

  function atualizarCampo(evento) {
    const { name, value } = evento.target
    setFormulario((atual) => ({ ...atual, [name]: value }))
  }

  async function enviarFormulario(evento) {
    evento.preventDefault()
    setErroForm('')
    setEnviando(true)

    try {
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario),
      })
      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(dados.error || `Não foi possível adicionar o filme (${resposta.status}).`)
      }

      onFilmeAdicionado(dados)
      setFormulario(formularioInicial)
    } catch (erro) {
      setErroForm(erro.message || 'Não foi possível enviar o formulário.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section aria-labelledby="formulario-titulo">
      <h2 id="formulario-titulo">Adicionar filme</h2>
      <form className="formulario" onSubmit={enviarFormulario}>
        <label>
          Nome
          <input
            type="text"
            name="nome"
            value={formulario.nome}
            onChange={atualizarCampo}
          />
        </label>

        <label>
          Género
          <select
            name="genero"
            value={formulario.genero}
            onChange={atualizarCampo}
          >
            <option value="">Selecione um género</option>
            <option value="Ação">Ação</option>
            <option value="Comédia">Comédia</option>
            <option value="Drama">Drama</option>
            <option value="Ficção científica">Ficção científica</option>
            <option value="Terror">Terror</option>
            <option value="Romance">Romance</option>
          </select>
        </label>

        <label>
          Duração (minutos)
          <input
            type="number"
            name="duracao"
            min="0"
            value={formulario.duracao}
            onChange={atualizarCampo}
          />
        </label>

        {erroForm && <p className="erro" role="alert">{erroForm}</p>}
        <button type="submit" disabled={enviando}>
          {enviando ? 'A enviar...' : 'Adicionar'}
        </button>
      </form>
    </section>
  )
}

export default Formulario
