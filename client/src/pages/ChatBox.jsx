import { useEffect, useRef, useState } from 'react'
import React from 'react'
import { dummyMessagesData, dummyUserData } from '../assets/assets'
import x01 from '../assets/x01.jpg'
import { ImageIcon, SendHorizonal, Mic, Square } from 'lucide-react'

const ChatBox = () => {

    const messages = dummyMessagesData
    const [text, setText] = useState('')
    const [image, setImage] = useState(null)
    const [audio, setAudio] = useState(null)
    const [isRecording, setIsRecording] = useState(false)
    const [recorder, setRecorder] = useState(null)
    const [user, setUser] = useState(dummyUserData)
    const messagesEndRef = useRef(null)

    const sendMessage = async () => {
        if (text.trim() || image || audio) {
            const newMsg = {
                to_user_id: user._id,
                text: text,
                message_type: image ? "image" : audio ? "audio" : "text",
                media_url: image ? URL.createObjectURL(image) : audio ? URL.createObjectURL(audio) : null,
                createdAt: new Date().toISOString()
            }

            messages.push(newMsg) // ⚠️ just pushing into dummy array (replace with backend send later)

            setText('')
            setImage(null)
            setAudio(null)
        }
    }

    // auto-scroll
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    // start recording
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mediaRecorder = new MediaRecorder(stream)
            let chunks = []

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunks.push(e.data)
            }

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunks, { type: 'audio/webm' })
                setAudio(blob)
                chunks = []
            }

            mediaRecorder.start()
            setRecorder(mediaRecorder)
            setIsRecording(true)
        } catch (error) {
            console.error("Mic access denied:", error)
        }
    }

    // stop recording
    const stopRecording = () => {
        if (recorder) {
            recorder.stop()
            recorder.stream.getTracks().forEach(track => track.stop())
            setIsRecording(false)
        }
    }

    return user && (
        <div className='flex flex-col h-screen'>
            {/* Header */}
            <div className='flex items-center gap-2 p-2 md:px-10 xl:pl-42 bg-gradient-to-r
            from-indigo-50 to-purple-50 border-b border-gray-300'>
                <img src={x01} alt="" className='size-8 rounded-full' />
                <div>
                    <p className='font-medium'>{user.full_name}</p>
                    <p className='text-sm text-gray-500 -mt-1.5'>@{user.username}</p>
                </div>
            </div>

            {/* Messages */}
            <div className='p-5 md:px-10 h-full overflow-y-scroll'>
                <div className='space-y-4 max-w-4xl mx-auto'>
                    {
                        messages.toSorted((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
                            .map((message, index) => (
                                <div key={index} className={`flex flex-col ${message.to_user_id !== user._id ?
                                    'items-start' : 'items-end'}`}>
                                    <div className={`p-2 text-sm max-w-sm bg-white text-slate-700 rounded-lg shadow
                                        ${message.to_user_id !== user._id ? 'rounded-bl-none' : 'rounded-br-none'}`}>
                                        {message.message_type === 'image' &&
                                            <img src={message.media_url} className='w-full max-w-sm rounded-lg mb-1' alt="" />
                                        }
                                        {message.message_type === 'audio' &&
                                            <audio controls className="mb-1 w-48">
                                                <source src={message.media_url} type="audio/webm" />
                                                Your browser does not support the audio element.
                                            </audio>
                                        }
                                        {message.text && <p>{message.text}</p>}
                                    </div>
                                </div>
                            ))
                    }
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Bar */}
            <div className='px-4'>
                <div className='flex items-center gap-3 pl-5 p-1.5 bg-white w-full max-w-xl mx-auto border border-gray-200
                shadow rounded-full mb-5'>
                    
                    {/* Text Input */}
                    <input type="text" className='flex-1 outline-none text-slate-700'
                        placeholder="Type a message here..."
                        onKeyDown={e => e.key === 'Enter' && sendMessage()}
                        onChange={(e) => setText(e.target.value)} value={text} />

                    {/* Image Upload */}
                    <label htmlFor="image">
                        {
                            image
                                ? <img src={URL.createObjectURL(image)} className='h-8 rounded' alt="" />
                                : <ImageIcon className='w-7 h-9 text-gray-400 cursor-pointer' />
                        }
                        <input type="file" id="image" accept="image/*" hidden onChange={(e) =>
                            setImage(e.target.files[0])
                        } />
                    </label>

                    {/* Mic / Stop Button */}
                    {
                        isRecording ? (
                            <Square onClick={stopRecording} className="size-7 text-red-500 cursor-pointer" />
                        ) : (
                            <Mic onClick={startRecording} className="size-7 text-gray-400 cursor-pointer" />
                        )
                    }

                    {/* Send Button */}
                    <button onClick={sendMessage} className='bg-gradient-to-br from-indigo-500 to-purple-600
                        hover:from-indigo-700 hover:to-purple-800 active:scale-95 
                        cursor-pointer text-white p-2 rounded-full'>
                        <SendHorizonal size={18} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ChatBox
