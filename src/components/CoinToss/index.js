// Write your code here
import {useState} from 'react'
import './index.css'

const CoinToss = () => {
  const [total, setTotal] = useState(0)
  const [head, setHead] = useState(0)
  const [tail, setTail] = useState(0)
  const [imageUrl, setImageUrl] = useState(
    'https://assets.ccbp.in/frontend/react-js/heads-img.png',
  )

  const onClickTossCoin = () => {
    const toss = Math.floor(Math.random() * 2)
    setTotal(prev => prev + 1)
    if (toss === 0) {
      setHead(prev => prev + 1)
      setImageUrl('https://assets.ccbp.in/frontend/react-js/heads-img.png')
    } else {
      setTail(prev => prev + 1)
      setImageUrl('https://assets.ccbp.in/frontend/react-js/tails-img.png')
    }
  }
  return (
    <div className="bg-container">
      <div className="card-container">
        <h1>Coin Toss Game</h1>
        <p>Heads (or) Tails</p>
        <img src={imageUrl} alt="toss result" />
        <div className="button-container">
          <button type="button" onClick={onClickTossCoin}>
            Toss Coin
          </button>
        </div>
        <div className="list-of-paragraphs">
          <p>Total: {total}</p>
          <p>Heads: {head}</p>
          <p>Tails: {tail}</p>
        </div>
      </div>
    </div>
  )
}
export default CoinToss
