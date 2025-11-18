import React from 'react'
import { threads } from './dummy-data/threads-data'

export default function Threads() {
  return (
    <div className='w-full flex flex-col space-y-[10px] p-[20px] border border-black rounded-[4.5px]'>
        <h1 className='font-bold'>Threads</h1>

        <div className='flex flex-col space-y-[10px] border-b border-black pb-[20px] mb-[20px]'>
            <textarea 
                name="" 
                id=""
                className='border border-gray-300 p-2 rounded-md min-h-[200px] min-w-[500px]'
            >
            </textarea>

            <button>
                Post Thread
            </button>
        </div>

        <div className='flex flex-col space-y-[20px]'>
            <h3 className='font-bold'>Existing Thread ({threads.length})</h3>

            {threads.map((thread) => (
                <div 
                    key={thread.id}
                    className='border border-gray-400 p-[20px] rounded-[4.5px] min-h-[200px] min-w-[500px]'
                >
                    {(threads.length > 0) ? (
                        <div className='flex flex-col space-y-[10px]'>
                            <div className='flex flex-col space-y-[10px]'>
                                <div className='flex flex-row space-x-[10px] align-center'>
                                    <div>
                                        <img 
                                            src={thread.user.imgUrl} 
                                            alt={thread.user.name} 
                                            className='w-[50px] h-[50px] rounded-full object-cover border border-gray-400'
                                        />
                                    </div>
                        
                                    <div className='flex flex-col text-left'>
                                        <p><b>{thread.user.name}</b></p>
                                        <p>{thread.createdAt}</p>
                                    </div>
                                </div>
                                <p className='italic text-left border-b border-gray-400 pb-[10px]'>" {thread.text} "</p>
                            </div>

                            <div className='flex flex-col space-y-[10px]'>
                                <h4 className='font-bold'>Comments ({thread.comments.length})</h4>

                                {/* {(threads.comments.length > 0) ? (
                                    <div className='flex flex-col space-y-[10px]'>
                                        {threads.comments.map((comment) => (
                                            <div key={comment.id} className='border border-gray-300 p-2 rounded-md'>
                                                <p><b>{comment.user.name}</b></p>
                                                <p>{comment.text}</p>
                                            </div>
                                        ))}
                                    </div>
                                ):(
                                    <p><i>No comments available.</i></p>
                                )} */}
                            </div>
                        </div>
                    ): (
                        <p><i>No threads available.</i></p>
                    )}
                </div>
            ))}
        </div>
    </div>
  )
}
