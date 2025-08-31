import React, { useEffect, useState, useRef } from 'react'
import { BadgeCheck, X } from 'lucide-react'
import x01 from '../assets/x01.jpg'

const StoryViewer = ({ viewStory, setViewStory }) => {
    const [progress, setProgress] = useState(0)
    const [isPaused, setIsPaused] = useState(false)
    const videoRef = useRef(null)
    const startTimeRef = useRef(null)
    const pausedTimeRef = useRef(0)
    const rafRef = useRef(null)

    // IMAGE / TEXT STORY
    useEffect(() => {
        if (viewStory && viewStory.media_type !== 'video') {
            const duration = 10000 // 10s
            setProgress(0)
            startTimeRef.current = Date.now()
            pausedTimeRef.current = 0

            const update = () => {
                if (!isPaused) {
                    const elapsed = Date.now() - startTimeRef.current - pausedTimeRef.current
                    const percent = Math.min((elapsed / duration) * 100, 100)
                    setProgress(percent)
                    if (percent >= 100) {
                        setViewStory(null)
                        return
                    }
                }
                rafRef.current = requestAnimationFrame(update)
            }

            rafRef.current = requestAnimationFrame(update)

            return () => cancelAnimationFrame(rafRef.current)
        }
    }, [viewStory, isPaused, setViewStory])

    // VIDEO STORY
    useEffect(() => {
        if (viewStory?.media_type === "video" && videoRef.current) {
            const video = videoRef.current

            const update = () => {
                if (video.duration) {
                    setProgress((video.currentTime / video.duration) * 100)
                }
                rafRef.current = requestAnimationFrame(update)
            }

            if (isPaused) {
                video.pause()
            } else {
                video.play()
                rafRef.current = requestAnimationFrame(update)
            }

            return () => cancelAnimationFrame(rafRef.current)
        }
    }, [isPaused, viewStory])

    const handleClose = () => {
        setViewStory(null)
    }

    if (!viewStory) return null

    const renderContent = () => {
        switch (viewStory.media_type) {
            case 'image':
                return <img src={viewStory.media_url} alt="" className='max-w-full max-h-screen object-contain' />
            case 'video':
                return (
                    <video
                        ref={videoRef}
                        onEnded={() => setViewStory(null)}
                        src={viewStory.media_url}
                        className='max-h-screen'
                        autoPlay
                        controls={false}
                    />
                )
            case 'text':
                return (
                    <div className='w-full h-full flex items-center justify-center p-8 text-white text-2xl font-bold text-center'>
                        {viewStory.content}
                    </div>
                )
            default:
                return null
        }
    }

    return (
        <div
            className='fixed inset-0 h-screen bg-black bg-opacity-90 z-110 flex items-center justify-center'
            style={{ backgroundColor: viewStory.media_type === 'text' ? viewStory.background_color : '#000000' }}
            onClick={() => setIsPaused(prev => !prev)}
        >

            {/* Progress Bar */}
            <div className='absolute top-0 left-0 w-full h-1 bg-gray-700'>
                <div
                    className='h-full bg-white transition-none'
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* User Info */}
            <div className='absolute top-4 left-4 flex items-center space-x-3 p-2 px-4 sm:px-8 backdrop-blur-2xl rounded bg-black/50'>
                <img src={x01} alt="" className='size-7 sm:size-8 rounded-full object-cover border border-white' />
                <div className='text-white font-medium flex items-center gap-1.5'>
                    <span>{viewStory.user?.full_name}</span>
                    <BadgeCheck size={18} />
                </div>
            </div>

            {/* Close Button */}
            <button onClick={handleClose} className='absolute top-4 right-4 text-white text-3xl font-bold focus:outline-none'>
                <X className='w-8 h-8 hover:scale-110 transition cursor-pointer' />
            </button>

            {/* Content */}
            <div className='max-w-[90vw] max-h-[90vh] flex items-center justify-center'>
                {renderContent()}
            </div>
        </div>
    )
}

export default StoryViewer
