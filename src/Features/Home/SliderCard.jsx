import React from 'react'
import { useNavigate } from 'react-router'
function SliderCard({ data }) {
    const { id, title, thumbnail, short_Description, game_url, freetogame_profile_url, publisher, developer, genre, platform, release_date } = data
    const navigate = useNavigate()
    return (
        <div onClick={() => {
            navigate(`/game/${id}`)
        }} className={`h-100 bg-cover rounded-2xl p-10 `} style={{ backgroundImage: `url(${thumbnail})` }}>
            <div className="bg-[rgb(0,0,0,0.1)] backdrop-blur-xl text-white p-10 rounded-2xl w-100 h-full flex flex-col gap-3">
                <h1 className="text-4xl">{title}</h1>
                <p>{short_Description}</p>
                <div className="flex gap-1">
                    {genre.split(",").map((element) => {
                        return <span className="bg-red-600  rounded-full text-sm p-2 flex justify-center items-center">{element}</span>
                    })}
                </div>
                <h2>{platform}</h2>
                <h2>{publisher}</h2>
            </div>
        </div >
    )
}

export default SliderCard