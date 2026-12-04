import './Rating.css'

const Rating = ({ value, count }) => {
  const full = Math.round(value)
  return (
    <div className="rating" aria-label={`Rated ${value} out of 5`}>
      <span className="stars">
        {'★'.repeat(full)}
        <i>{'★'.repeat(5 - full)}</i>
      </span>
      <b>{value.toFixed(1)}</b>
      {count !== undefined && <small>({count.toLocaleString()})</small>}
    </div>
  )
}

export default Rating
