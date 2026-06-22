import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import Slider from "react-slick"

function Game() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [game, setGame] = useState({})
  useEffect(() => {
    axios
      .get(`https://www.freetogame.com/api/game?id=${id}`)
      .then((res) => {
        setGame(res.data)
      })
  }, [])

  return (
    <main className="h-2/2  p-10  text-white bg-[url(/images/154376.jpg)] bg-cover">
      <div className="flex flex-col backdrop-blur-2xl rounded-xl">

        <section className="h-1/2 flex">
          <div className="p-5 w-1/2">
            <h1 className="text-4xl flex items-center gap-10 ">{game.title} <span className="text-sm">{game.status == 'Online' ? '🟢' : '🔴'}</span></h1>
            <h2 className="text-xl">{game.genre}</h2>
            <h2 className="text-xl">{game.platform}</h2>
            <h2 className="text-xl">{game.publisher}</h2>
            <h2 className="text-xl">{game.release_date}</h2>

            <button className="m-4 bg-orange-600 p-3 rounded-2xl">Play Game</button>
          </div>
          <div className="p-10 px-40 w-1/2 flex justify-center items-center">
            <img src={game.thumbnail} className="w-full h-full object-cover rounded-2xl" />
          </div>
        </section>
        <section className="h-1/2  flex">
          <div className="w-1/2 p-3">
            <h1 className="text-3xl">Description</h1>
            <p className=" h-60 overflow-scroll">{game.description}</p>
          </div>
          <div className="w-1/2 p-5 flex justify-center items-center">
            <Slider className="h-9/10 w-9/10 p-10">
              {game?.screenshots?.map((screen) => {
                return (
                  <div className="  h-50 w-full">
                    <img src={screen?.image} className="rounded-xl shadow h-full w-full object-cover" />
                  </div>
                )
              })}
            </Slider>
          </div>
        </section>

      </div>

    </main>
  )
}

export default Game