import { useEffect, useState } from 'react'
import './App.css'
import Formulario from './Formulario.jsx'
import Item from './Item.jsx'
import Estatisticas from './Estatisticas.jsx'

const API_URL = 'http://localhost:3000/api/filmes'
const genres = ['Ação', 'Comédia', 'Drama', 'Sci-Fi', 'Terror', 'Romance']

function App() {
  const [filmes, setFilmes] = useState([])
  const [erroGet, setErroGet] = useState('')
  const [erroDelete, setErroDelete] = useState('')
  const [genreFiltro, setGenreFiltro] = useState('')
  const [pesquisa, setPesquisa] = useState('')
  const [apagandoIds, setApagandoIds] = useState([])
  const [versaoEstatisticas, setVersaoEstatisticas] = useState(0)
  const [ordemAno, setOrdemAno] = useState(null)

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
    setVersaoEstatisticas((versao) => versao + 1)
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
      setVersaoEstatisticas((versao) => versao + 1)
    } catch (erro) {
      setErroDelete(erro.message || 'Não foi possível apagar o filme.')
    } finally {
      setApagandoIds((idsAtuais) => idsAtuais.filter((apagandoId) => apagandoId !== id))
    }
  }

  const termoPesquisa = pesquisa.trim().toLocaleLowerCase()
  const filmesFiltrados = filmes.filter((filme) => (
    (!genreFiltro || filme.genre === genreFiltro) &&
    (!termoPesquisa || filme.name.toLocaleLowerCase().includes(termoPesquisa))
  ))
  const filmesOrdenados = [...filmesFiltrados].sort((filmeA, filmeB) => {
    if (!ordemAno) return 0
    return ordemAno === 'asc'
      ? filmeA.year - filmeB.year
      : filmeB.year - filmeA.year
  })

  return (
    <main className="app">
      <h1>MovieStation</h1>

      <Formulario onFilmeAdicionado={adicionarFilme} />
      <Estatisticas versao={versaoEstatisticas} />

      <section aria-labelledby="lista-titulo">
        <h2 id="lista-titulo">Filmes</h2>
        {erroGet && <p className="erro" role="alert">{erroGet}</p>}
        {erroDelete && <p className="erro" role="alert">{erroDelete}</p>}

        <div className="filtros">
          <label>
            Filtrar por género
            <select
              value={genreFiltro}
              onChange={(evento) => setGenreFiltro(evento.target.value)}
            >
              <option value="">Todos os géneros</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>{genre}</option>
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

          <button
            type="button"
            onClick={() => setOrdemAno((atual) => {
              if (atual === null || atual === 'desc') return 'asc'
              return 'desc'
            })}
          >
            {ordemAno === 'asc'
              ? 'Ordenar ano: maior primeiro'
              : ordemAno === 'desc'
                ? 'Ordenar ano: menor primeiro'
                : 'Ordenar por ano'}
          </button>
        </div>

        <p aria-live="polite">A mostrar {filmesFiltrados.length} de {filmes.length}</p>
        {!erroGet && filmes.length === 0 && <p>Ainda não há filmes.</p>}
        {filmes.length > 0 && filmesFiltrados.length === 0 && (
          <p>Não foram encontrados filmes.</p>
        )}
        <ul className="lista-filmes">
          {filmesOrdenados.map((filme) => (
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
