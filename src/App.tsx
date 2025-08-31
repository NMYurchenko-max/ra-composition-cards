import './App.scss'
import Card from './components/Card'
import CardLink from './components/CardLink'
import CardText from './components/CardText'

/**
 * Основной компонент приложения, который отображает коллекцию карт.
 * Каждая карта отображает информацию о географических местах с изображениями и ссылками.
 * 
 * @returns - Контейнер для Div с двумя компонентами карты, отображая географическую информацию
 */
function App() {
  return (
    <div className='cards'>
      <Card
        imgSrc="https://cs15.pikabu.ru/post_img/big/2025/03/05/2/1741137759331325785.png"
        className="card-img-"
        position="top"
        alt="Image cap"
      >
        <CardText
          title="Гора Кайлас"
          text="Eдинственная в мире вершина, которая считается священной у адептов шести религий. Вот поэтому на нее не ступала нога человека..."
        >
          <CardLink link="https://pikabu.ru/story/svyashchennaya_gora_kaylas__nedostupnaya_dlya_lyudey_vershina_12456631" text="Подробнее" />
        </CardText>
      </Card>

      <Card imgSrc={''} className={''} position={''} alt={''}>
        <CardText
          title="Географические странности"
          text="Тибет… В районе самого известного нагорья планеты находятся десятки вершин, которые уже давно покорились человечеству..."
        >
          <CardLink link="https://www.drive2.ru/b/452073552682680399/" text="Подробнее" />
        </CardText>
      </Card>
    </div>
  )
}

export default App
