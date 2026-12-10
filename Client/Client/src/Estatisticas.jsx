import { useEffect, useState } from 'react'

const ESTATISTICAS_URL = 'http://localhost:3000/api/filmes/estatisticas'

function Estatisticas({ versao }) {
  const [estatisticas, setEstatisticas] = useState(null)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function carregarEstatisticas() {
      setCarregando(true)
      setErro('')

      try {
        const resposta = await fetch(ESTATISTICAS_URL)
        if (!resposta.ok) {
          throw new Error(`Não foi possível carregar as estatísticas (${resposta.status}).`)
        }

        setEstatisticas(await resposta.json())
      } catch (erroCarregamento) {
        setErro(erroCarregamento.message || 'Não foi possível carregar as estatísticas.')
      } finally {
        setCarregando(false)
      }
    }

    carregarEstatisticas()
  }, [versao])

  return (
    <section className="estatisticas" aria-labelledby="estatisticas-titulo">
      <h2 id="estatisticas-titulo">Estatísticas</h2>
      {carregando && <p>A carregar estatísticas...</p>}
      {erro && <p className="erro" role="alert">{erro}</p>}
      {!carregando && !erro && estatisticas && (
        <>
          <p><strong>Total:</strong> {estatisticas.total}</p>
          <p><strong>Média dos anos:</strong> {Math.round(estatisticas.mediaAno)}</p>
          <p><strong>Filmes por género:</strong></p>
          <ul>
            {Object.entries(estatisticas.porGenero).map(([genero, quantidade]) => (
              <li key={genero}>{genero}: {quantidade}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

export default Estatisticas
