import { useEffect, useState } from 'react'
import './App.css'
import Formulario from './Formulario.jsx'
import Item from './Item.jsx'

const API_URL = 'http://localhost:3000/api/filmes'
const generos = ['Ação', 'Comédia', 'Drama', 'Ficção científica', 'Terror', 'Romance']

function App() {
  const [filmes, setFilmes] = useState([])
  const [erroGet, setErroGet] = useState('')
  const [erroDelete, setErroDelete] = useState('')
  const [generoFiltro, setGeneroFiltro] = useState('')
  const [pesquisa, setPesquisa] = useState('')
  const [apagandoIds, setApagandoIds] = useState([])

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

  async function apagarFilme(id) {
    setErroDelete('')
    setApagandoIds((idsAtuais) => [...idsAtuais, id])

    try {
      const resposta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })

      if (!resposta.ok) {
        const contentType = resposta.headers.get('content-type') || ''
        const dados = contentType.includes('application/json')
          ? await resposta.json()
          : {}
        throw new Error(dados.error || `Não foi possível apagar o filme (${resposta.status}).`)
      }

      setFilmes((filmesAtuais) => filmesAtuais.filter((filme) => filme.id !== id))
    } catch (erro) {
      setErroDelete(erro.message || 'Não foi possível apagar o filme.')
    } finally {
      setApagandoIds((idsAtuais) => idsAtuais.filter((apagandoId) => apagandoId !== id))
    }
  }

  const termoPesquisa = pesquisa.trim().toLocaleLowerCase()
  const filmesFiltrados = filmes.filter((filme) => (
    (!generoFiltro || filme.genero === generoFiltro) &&
    (!termoPesquisa || filme.nome.toLocaleLowerCase().includes(termoPesquisa))
  ))

  return (
    <main className="app">
      <h1>MovieStation</h1>

      <Formulario onFilmeAdicionado={adicionarFilme} />

      <section aria-labelledby="lista-titulo">
        <h2 id="lista-titulo">Filmes</h2>
        {erroGet && <p className="erro" role="alert">{erroGet}</p>}
        {erroDelete && <p className="erro" role="alert">{erroDelete}</p>}

        <div className="filtros">
          <label>
            Filtrar por género
            <select
              value={generoFiltro}
              onChange={(evento) => setGeneroFiltro(evento.target.value)}
            >
              <option value="">Todos os géneros</option>
              {generos.map((genero) => (
                <option key={genero} value={genero}>{genero}</option>
              ))}
            </select>
          </label>

          <label>
            Pesquisar por nome
            <input
              type="search"
              value={pesquisa}
              onChange={(evento) => setPesquisa(evento.target.value)}
            />
          </label>
        </div>

        <p aria-live="polite">A mostrar {filmesFiltrados.length} de {filmes.length}</p>
        {!erroGet && filmes.length === 0 && <p>Ainda não há filmes.</p>}
        {filmes.length > 0 && filmesFiltrados.length === 0 && (
          <p>Não foram encontrados filmes.</p>
        )}
        <ul className="lista-filmes">
          {filmesFiltrados.map((filme) => (
            <Item
              key={filme.id}
              filme={filme}
              onDelete={apagarFilme}
              apagando={apagandoIds.includes(filme.id)}
            />
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
