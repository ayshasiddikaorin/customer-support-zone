import React from 'react'

export const TicketComponent = (
    {
        id,
        title,
        description,
        customer,
        priority,
        status,
        createdAt,
        onClick 
    }
) => {
    return ( 
        <div
            className="bg-white rounded-xl cursor-pointer hover:shadow-lg transition"
            onClick={() => onClick && onClick(id)} 
        >
            <div className="py-4 px-4">
                <div className="flex justify-between">
                    <h1 className="font-semibold text-xl">{title}</h1>
                    <p className={`text-sm px-6 py-1 rounded-xl  font-semibold 
                        ${status === "Open" ? "bg-green-200  text-green-800" : "bg-yellow-200  text-yellow-800" }
                    `}>
                       <i class={`fa-solid fa-circle 
                        ${status === "Open" ? " text-green-600" : "  text-yellow-500" }
                       `}></i> {status}
                    </p>
                </div>
                <p className="mt-2">{description}</p>
                <div className="flex justify-between mt-4 text-sm">
                    <div className="flex gap-4">
                        <span>#{id}</span>
                        <span
                            className={`font-semibold ${priority === "High" ? "text-red-400" : ( priority === "Medium" ? "text-yellow-500" : "text-green-400" )
                                }`}
                        >
                            {priority.toUpperCase()} PRIORITY
                        </span>
                    </div>
                    <div className="flex gap-4">
                        <span>{customer}</span>
                        <span><i class="fa-regular fa-calendar"></i> {createdAt}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
