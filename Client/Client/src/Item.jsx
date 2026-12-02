function Item({ filme, onDelete, apagando }) {
  return (
    <li>
      <strong>{filme.name}</strong>
      <span>{filme.genre} · {filme.year}</span>
      {filme.Description && <span>{filme.Description}</span>}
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
