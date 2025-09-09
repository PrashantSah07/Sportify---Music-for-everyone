import React from 'react'
type LoadingCount = {
    loadingCount: number
}

const Loading2: React.FC<LoadingCount> = ({ loadingCount }) => {
    const array = new Array(loadingCount).fill(null)

    return (
        <>
            {array.map((_, index) => {
                return (
                    <div key={index} className="rounded-sm w-[200px] h-[250px] bg-gradient-to-b from-[#121212] to-[#1f1f1f] animate-pulse" />
                )
            })}

        </>
    )
}

export default Loading2;
