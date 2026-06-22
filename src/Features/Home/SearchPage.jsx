
import { useState, useEffect, useDebugValue } from "react"
import { BsSearch } from "react-icons/bs"
import Slider from "react-slick"
import SliderCard from "./SliderCard"
import axios from "axios"
function SearchPage() {
    const [search, setSearch] = useState('')
    const [games, setGames] = useState([])
    const [displayGames, setDisplayGames] = useState(games)

    

    useEffect(() => {
        axios
            .get('https://www.freetogame.com/api/games')
            .then((res) => {
                setGames(res.data)
                setDisplayGames(res.data)
            })
    }, [])

    useEffect(() => {
        let filterGame = games.filter((game) => {
            return game.title.toLowerCase().includes(search.toLowerCase())
        })
        search ? setDisplayGames(filterGame) : setDisplayGames(games)
    }, [search])

    return (
        <main className="h-screen w-screen bg-black">
            <section className="h-1/5 flex justify-center items-center bg-salte-400 gap-3">
                <input value={search} type="text" className="p-2 rounded-xl bg-rose-600 shadow-2xl outline-none focus:bg-rose-300" placeholder="Search A Game" onChange={(event) => {
                    setSearch(event.target.value)
                }} />
                <button className="bg-rose-600 p-2 rounded-2xl hover:bg-rose-300 "><BsSearch size={25} /></button>
            </section>
            <div className="h-auto flex items-center justify-center w-screen">
                <Slider className="h-9/10  w-9/10 p-10" arrows={false} autoplay={true} autoplaySpeed={2000} >
                    {displayGames?.map((game) => {
                        return <SliderCard data={game} />
                    })}
                </Slider>
            </div>
        </main>
    )
}

export default SearchPage