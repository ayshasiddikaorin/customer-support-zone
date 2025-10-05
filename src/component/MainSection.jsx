import { useState } from 'react'
import vector1 from '../assets/Vector1.png'
import vector2 from '../assets/Vector2.png'
import { TicketComponent } from './item/TicketComponent'
import data from '../data/data.json'
import { ToastContainer, toast } from 'react-toastify';
export const MainSection = () => {
    const [AllData, setAllData] = useState(data);
    const [inProgress, setInProgress] = useState([])
    const [inProgressCount, setInProgressCount] = useState(0);
    const [resolveCount, setResolveCount] = useState(0);
    const [resolved, setResolved] = useState([])

    const handleTicketClick = (id) => {
        const ticket = data.find(t => t.id === id)
        setInProgress(prev => [...prev, ticket]);
        setInProgressCount(prev => prev + 1);
        toast("In Progress!");
    };
    const taskComplete = (id) => {
        const updatedInProgress = inProgress.filter(t => t.id !== id);
        const ticket = data.find(t => t.id === id);
        setAllData(prev => prev.filter(t => t.id !== id));
        setInProgress(updatedInProgress);
        setResolved(prev => [...prev, ticket]);

        setInProgressCount(updatedInProgress.length);
        setResolveCount(prev => prev + 1);
        toast("Completed!");
    };
    return (
        <div>
            <ToastContainer />
            <div className='flex justify-evenly flex-col md:flex-row  items-center mt-8 p-[40px]'>
                <div className=' w-[80vw] md:w-[45vw] h-[40vh] justify-center items-center flex rounded-lg relative'>
                    <div className='font-semibold z-40 flex flex-col justify-center items-center text-white gap-4 '>
                        <span className='text-3xl'> In-Progress</span>
                        <span className=' text-5xl'> {inProgressCount} </span>
                    </div>

                    <div className='absolute   bg-gradient-to-r from-[#632EE3]  to-[#9F62F2] w-[80vw] md:w-[45vw]  h-[40vh] z-10 rounded-xl'>
                        <img src={vector1} alt="vector1" className='absolute top-0 left-0 z-20  h-[40vh] w-[45%]' />
                        <img src={vector2} alt="vector2" className='absolute bottom-0 right-0 z-20 h-[40vh] w-[45%]' />
                    </div>
                </div>

                <div className='  w-[80vw] md:w-[45vw]  h-[40vh] justify-center items-center flex rounded-lg relative mt-4 md:mt-0'>
                    <div className='font-semibold z-40 flex flex-col justify-center items-center text-white gap-4'>
                        <span className='text-3xl'> Resolved</span>
                        <span className=' text-5xl'>{resolveCount} </span>
                    </div>

                    <div className='absolute   bg-gradient-to-r from-[#54CF68]  to-[#00827A] w-[80vw] md:w-[45vw]  h-[40vh] z-10 rounded-xl'>
                        <img src={vector1} alt="vector1" className='absolute top-0 left-0 z-20  h-[40vh] w-[45%]' />
                        <img src={vector2} alt="vector2" className='absolute bottom-0 right-0 z-20 h-[40vh] w-[45%]' />
                    </div>
                </div>
            </div>

            <div class="grid md:grid-cols-4  grid-cols-1   p-[50px]">
                <div class="md:col-span-3 col-span-1 ">
                    <h1 className='text-xl font-semibold'> Customer Tickets </h1>
                    <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4 my-4 pr-4'>
                        {AllData.map((ticket) => (
                            console.log(ticket),
                            <TicketComponent
                                key={ticket.id}
                                id={ticket.id}
                                title={ticket.title}
                                description={ticket.description}
                                customer={ticket.customer}
                                priority={ticket.priority}
                                status={ticket.status}
                                createdAt={ticket.createdAt}
                                onClick={handleTicketClick}
                            />
                        ))}
                    </div>
                </div>

                <div class="col-span-1">
                    <div className='flex flex-col '>
                        {/* Task Status */}
                        <div className='mb-8'>
                            <h1 className='text-xl font-semibold'> Task Status </h1>
                            {inProgress.length > 0 ? (

                                inProgress.map((progressData) => (
                                    <div className='px-4 py-2 my-2 bg-white rounded-xl'>
                                        <p className='font-semibold text-lg'>{progressData.title}</p>
                                        <button className='w-full py-2 px-2 my-4 bg-green-600 text-white rounded font-semibold'
                                            onClick={() => taskComplete(progressData.id)}
                                        >Complete</button>
                                    </div>

                                ))
                            )
                                :
                                (<div className=" my-2 bg-white rounded-xl flex flex-col">
                                    <span className='py-6 px-4'> Select a ticket to add to Task Status</span>
                                </div>

                                )}

                        </div>


                        {/* Resolved Task */}
                        <div className='my-8'>
                            <h1 className='text-xl font-semibold'> Resolved Task </h1>
                            <div className='px-4 py-2 my-2 bg-white rounded-xl'>
                                {resolved.length > 0 ? (
                                    resolved.map((resolvedData) => (

                                        <div className='bg-green-100 py-2 px-4 my-2 rounded-xl'>
                                            <p className='text-lg font-semibold'>{resolvedData.title}</p>
                                            <div className='flex justify-between'>
                                                <p className='text-green-600 font-semibold'><i class="fa-solid fa-check"></i> Completed</p>
                                                <button className='text-sm text-gray-400'>Click to Remove</button>
                                            </div>

                                        </div>
                                    ))
                                ) : (
                                    <div className=" my-2 bg-white rounded-xl flex flex-col">
                                        <span className='py-2'>No resolved tasks yet.</span>
                                    </div>

                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
