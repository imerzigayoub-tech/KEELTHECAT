import React, { useState } from 'react';
import Character3D from '../components/Character3D';
import StoryContainer from '../components/StoryContainer';
import LoadingScreen from '../components/LoadingScreen';

const Home: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [is3DActive, setIs3DActive] = useState(false);
    const [show3DLayer, setShow3DLayer] = useState(false);

    const handleStoryComplete = () => {
        setShow3DLayer(true);
        setTimeout(() => {
            setIs3DActive(true);
            window.scrollTo({ top: 0, behavior: "instant" });
        }, 1500);
    };

    if (isLoading) {
        return <LoadingScreen onLoadComplete={() => setIsLoading(false)} />;
    }

    return (
        <div className={`w-full bg-white relative selection:bg-pink-500 selection:text-white ${is3DActive ? 'min-h-[1000vh]' : 'overflow-x-hidden'}`}>

            {/* 3D WORLD */}
            <div
                className={`fixed inset-0 z-0 transition-opacity duration-[2000ms] ease-in-out ${show3DLayer ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            >
                {show3DLayer && <Character3D />}
            </div>

            {/* STORY SCROLL */}
            {!is3DActive && (
                <div className={`relative z-10 w-full transition-opacity duration-1000 ${show3DLayer ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>

                    {/* Logo */}
                    <div className="fixed top-0 left-0 w-full z-50 p-6 flex justify-center pointer-events-none">
                        <img src="/logo.png" alt="AIOOOKI" className="h-16 w-auto opacity-80" />
                    </div>

                    <StoryContainer onComplete={handleStoryComplete} />
                </div>
            )}

        </div>
    );
};

export default Home;
