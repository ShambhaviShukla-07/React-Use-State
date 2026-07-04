import React,{useState} from 'react'

function Score() {
    const [score, setScore]= useState(0);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-400 via-purple-300 to-pink-500">
        <div className="bg-white p-10 border-1 border-green-300 rounded-4xl text-center shadow-lg shadow-green-500 w-[400px]">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">Cricket Score</h2>
            <p className="text-gray-500 mb-6 ">
                State Example Using <span className="font-bold">useState()</span>
            </p>
            <h1 className="text-7xl font-extrabold text-blue-400 mb-8">{score}</h1>
            <button className="border-2 border-double bg-green-800 text-white px-8 py-2 rounded-xl text-lg font-semibold hover:bg-green-700 shadow-[5px_5px_10px_rgba(0,200,200,1)] active:scale-95 transition-all duration-200 mb-3" 
            onClick={() => {
                setScore(score+1)
            }}>Increment</button>

            <button className="ml-2 border-2 border-double bg-blue-500 text-white px-8 py-2 rounded-xl text-lg font-semibold hover:bg-blue-600 shadow-[5px_5px_10px_rgba(0,200,200,1)] active:scale-95 transition-all duration-200 mb-3" 
            onClick={() => {
                setScore(score>0 ? score-1 : 0)
            }}>Decrement</button>

            <button className="border-2 border-double bg-red-700 text-white px-8 py-2 rounded-xl text-lg font-semibold hover:bg-red-800 shadow-[5px_5px_10px_rgba(0,200,200,1)] active:scale-95 transition-all duration-200 " 
            onClick={() => {
                setScore(score(0))
            }}>Reset</button>
        </div>
    </div>
  )
}

export default Score