import React from 'react'

function Pagination({ skip, setSkip, limit }) {
    return (
        <div className="flex gap-5 pt-2 justify-center">
            <button disabled={skip === 0} onClick={() => setSkip(skip - limit)}>
                Prev
            </button>

            <button onClick={() => setSkip(skip + limit)}>
                Next 
            </button>
        </div>
    )
}

export default Pagination
