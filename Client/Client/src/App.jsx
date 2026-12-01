import { useEffect, useState } from 'react'
import './App.css'
import Formulario from './Formulario.jsx'

const API_URL = 'http://localhost:3000/api/filmes'

function App() {
  const [filmes, setFilmes] = useState([])
  const [erroGet, setErroGet] = useState('')

  useEffect(() => {
    async function carregarFilmes() {
      try {
        const resposta = await fetch(API_URL)
        if (!resposta.ok) {
          throw new Error(`Não foi possível carregar os filmes (${resposta.status}).`)
        }

        setFilmes(await resposta.json())
        setErroGet('')
      } catch (erro) {
        setErroGet(erro.message || 'Não foi possível carregar os filmes.')
      }
    }

    carregarFilmes()
  }, [])

  function adicionarFilme(filme) {
    setFilmes((filmesAtuais) => [...filmesAtuais, filme])
  }

  return (
    <main className="app">
      <h1>MovieStation</h1>

      <Formulario onFilmeAdicionado={adicionarFilme} />

      <section aria-labelledby="lista-titulo">
        <h2 id="lista-titulo">Filmes</h2>
        {erroGet && <p className="erro" role="alert">{erroGet}</p>}
        {!erroGet && filmes.length === 0 && <p>Ainda não há filmes.</p>}
        <ul className="lista-filmes">
          {filmes.map((filme) => (
            <li key={filme.id}>
              <strong>{filme.nome}</strong>
              <span>{filme.genero} · {filme.duracao} min</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
