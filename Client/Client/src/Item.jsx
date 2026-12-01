function Item({ filme, onDelete, apagando }) {
  return (
    <li>
      <strong>{filme.nome}</strong>
      <span>{filme.genero} · {filme.duracao} min</span>
      <button
        type="button"
        disabled={apagando}
        onClick={() => onDelete(filme.id)}
      >
        {apagando ? 'A apagar...' : 'Apagar'}
      </button>
    </li>
  )
}

export default Item
