// Write your code here
import './index.css'

const PlanetItem = props => {
  const {details} = props
  const {name, imageUrl, description} = details

  return (
    <div className="slider-container">
      <img src={imageUrl} alt={`planet ${name}`} className="slide-img" />
      <h1 className="name">{name}</h1>
      <p className="para">{description}</p>
    </div>
  )
}
export default PlanetItem
