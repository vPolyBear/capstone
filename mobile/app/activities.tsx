import React, {useState, useEffect} from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Alert, TextInput, Animated, Image, NativeSyntheticEvent, NativeTouchEvent } from 'react-native';
import InputSpinner from 'react-native-input-spinner';
import { useSQLiteContext } from 'expo-sqlite';
import { Picker } from '@react-native-picker/picker';
import style from '../style';
import { Color, Link } from 'expo-router';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import { canSubmitJournalEntry } from '../src/lib/validation';
import { useRef } from 'react';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import Slider from '@react-native-community/slider';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';
import { Svg, Path } from 'react-native-svg';
import Toast from 'react-native-toast-message';
import { AppState } from 'react-native';

export default function Activities() {
    const [view, setView] = useState('listAllActivities');
    const [randomInsideActivity, setRandomInsideActivity] = useState<({ activity: string; picture: any } | null)>(null);
    const [randomOutsideActivity, setRandomOutsideActivity] = useState<({ activity: string; picture: any } | null)>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [randomShortSelfCare, setRandomShortSelfCare] = useState<({ selfCare: string;} | null)>(null);
    const [randomLongSelfCare, setRandomLongSelfCare] = useState<({ selfCare: string;} | null)>(null);
    const [timerKey, setTimerKey] = useState(0);
    const [timerFinished, setTimerFinished] = useState(false);
    const [randomMusic, setRandomMusic] = useState<({ name: string; audio: any } | null)>(null);
    const [shouldPlayMusic, setShouldPlayMusic] = useState(true);
    const relaxingPlayer = useAudioPlayer(require('../assets/audio/music/relaxing-music.mp3'));
    const peacefulPlayer = useAudioPlayer(require('../assets/audio/music/peaceful-music.mp3'));
    const energeticPlayer = useAudioPlayer(require('../assets/audio/music/energetic-music.mp3'));
    const powerfulPlayer = useAudioPlayer(require('../assets/audio/music/powerful-music.mp3'));
    const chillPlayer = useAudioPlayer(require('../assets/audio/music/chill-music.mp3'));
    const laidBackPlayer = useAudioPlayer(require('../assets/audio/music/laid-back-music.mp3'));
    const feelGoodPlayer = useAudioPlayer(require('../assets/audio/music/feel-good-music.mp3'));
    const calmingPlayer = useAudioPlayer(require('../assets/audio/music/calming-music.mp3'));

    const [randomNoise, setRandomNoise] = useState<({ name: string; audio: any } | null)>(null);
    const [shouldPlayNoise, setShouldPlayNoise] = useState(true);
    const rainPlayer = useAudioPlayer(require('../assets/audio/noise/rain-noise.mp3'));
    const birdsPlayer = useAudioPlayer(require('../assets/audio/noise/birds-noise.mp3'));
    const waterstreamPlayer = useAudioPlayer(require('../assets/audio/noise/waterstream-noise.mp3'));
    const fireplacePlayer = useAudioPlayer(require('../assets/audio/noise/fireplace-noise.mp3'));
    const windPlayer = useAudioPlayer(require('../assets/audio/noise/wind-noise.mp3'));
    const keyboardPlayer = useAudioPlayer(require('../assets/audio/noise/keyboard-noise.mp3'));
    const airplanePlayer = useAudioPlayer(require('../assets/audio/noise/airplane-noise.mp3'));
    const cityPlayer = useAudioPlayer(require('../assets/audio/noise/city-noise.mp3'));

    const [paths, setPaths] = useState<{ points: string[]; color: string }[]>([]);
    const [currentPath, setCurrentPath] = useState<string[]>([]);
    const [colorOption, setColorOption] = useState("black");

    const [isBoxBreathing, setIsBoxBreathing] = useState(false);
    const [boxBreathingTime, setBoxBreathingTime] = useState(4);
    const [isBellyBreathing, setIsBellyBreathing] = useState(false);
    const [bellyBreathingPhase, setBellyBreathingPhase] = useState('Inhale');

    
    const showActivityError = (activityName: string) => {
        Toast.show({
            type: 'error',
            text1: `${activityName} couldn't start`,
            text2: 'Something went wrong. Please try again.',
            visibilityTime: 5000,
        });
    };

    const [appIsActive, setAppIsActive] = useState(
        AppState.currentState === 'active'
    );

    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            setAppIsActive(nextAppState === 'active');
        });

        return () => {
            subscription.remove();
        };
    }, []);

    const changeColor = (color: string) => {

        setColorOption(color);
    };

    const onTouchEnd = () => {
        if (currentPath.length > 0) {
            setPaths(prevPaths => [
                ...prevPaths,
                { points: currentPath, color: colorOption }
            ]);
        }

        setCurrentPath([]);
    };

    const onTouchMove = (event: NativeSyntheticEvent<NativeTouchEvent>) => {
        const newPath = [...currentPath];

        const locationX = event.nativeEvent.locationX;
        const locationY = event.nativeEvent.locationY;

        const newPoint = `${newPath.length === 0 ? 'M' : 'L'}${locationX.toFixed(0)},${locationY.toFixed(0)}`;

        newPath.push(newPoint);
        setCurrentPath(newPath);
    };

    const handleClearButtonClick = () => {
        setPaths([]);
        setCurrentPath([]);

    };



    const moveCircleForBoxBreathingVertically = useRef(new Animated.Value(0)).current;
    const moveCircleForBoxBreathingHorizontally = useRef(new Animated.Value(0)).current;
    const circleSize = useRef(new Animated.Value(1)).current;

    const alarmPlayer = useAudioPlayer(require('../assets/audio/music/calm-alarm.mp3'));

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    const resetTimer = () => {
        setTimerKey(prev => prev + 1);
        setTimerFinished(false);
        setIsPlaying(false);
        try {
            alarmPlayer.pause();
            alarmPlayer.seekTo(0);
        } catch (error) {
            showActivityError('Self-care timer');
        }
    };

    const toggleTimer = () => {
        try {
            if (timerFinished) {
                setTimerKey(prev => prev + 1);
                setTimerFinished(false);
                setIsPlaying(true);
            } else {
                setIsPlaying(prev => !prev);
            }
        } catch (error) {
            showActivityError('Self-care timer');
        }
    };

    const noises = [
        { 
            name: 'Rain',
            audio: rainPlayer
        },
        { 
            name: 'Birds',
            audio: birdsPlayer
        },
        { 
            name: 'Water Stream',
            audio: waterstreamPlayer
        },
        {
            name: 'Fireplace',
            audio: fireplacePlayer
        },
        {
            name: 'Wind',
            audio: windPlayer
        },
        { 
            name: 'Keyboard Typing',
            audio: keyboardPlayer
        },
        { 
            name: 'Airplane',
            audio: airplanePlayer
        },
        { 
            name: 'City',
            audio: cityPlayer
        },
    ];

    const selectedPlayer2 = randomNoise?.audio ?? rainPlayer;
    const playerStatus2 = useAudioPlayerStatus(selectedPlayer2);

    useEffect(() => {
        const playMusic = async () => {
            try {
                if (view === 'doSoundActivity2' && randomNoise && shouldPlayNoise && appIsActive) {
                    await selectedPlayer2.play();
                } else {
                    selectedPlayer2.pause();
                }
            } catch (error) {
                showActivityError('Noise activity');
                setView('doSoundActivity');
            }
        };

        playMusic();
    }, [selectedPlayer2, view, randomNoise, shouldPlayNoise, appIsActive]);

    const music = [
        { 
            name: 'Relaxing',
            audio: relaxingPlayer
        },
        { 
            name: 'Peaceful',
            audio: peacefulPlayer
        },
        { 
            name: 'Energetic',
            audio: energeticPlayer
        },
        {
            name: 'Powerful',
            audio: powerfulPlayer
        },
        {
            name: 'Chill',
            audio: chillPlayer
        },
        { 
            name: 'Laid-back',
            audio: laidBackPlayer
        },
        { 
            name: 'Feel-good',
            audio: feelGoodPlayer
        },
        { 
            name: 'Calming',
            audio: calmingPlayer
        },
    ];

    const selectedPlayer = randomMusic?.audio ?? relaxingPlayer;
    const playerStatus = useAudioPlayerStatus(selectedPlayer);

    useEffect(() => {
        const playMusic = async () => {
            try {
                if (view === 'doSoundActivity1' && randomMusic && shouldPlayMusic && appIsActive) {
                    await selectedPlayer.play();
                } else {
                    selectedPlayer.pause();
                }
            } catch (error) {
                showActivityError('Music activity');
                setView('doSoundActivity');
            }
        };

        playMusic();
    }, [selectedPlayer, view, randomMusic, shouldPlayMusic, appIsActive]);

    const shortSelfCare = [
        {
            selfCare: 'Splash Water on Your Face',
        },
        {
            selfCare: 'Wash Your Face',
        },
        {
            selfCare: 'Drink Some Water',
        },
        {
            selfCare: 'Drink Some Tea',
        },
        {
            selfCare: 'Take a Screen Break',
        },
        {
            selfCare: 'Briefly Clean Up Around You',
        },
        {
            selfCare: 'Listen to Your Favorite Song',
        },
        {
            selfCare: 'Go Outside',
        },
        {
            selfCare: 'Dim the Lights',
        },
        {
            selfCare: 'Just Sit Down and Relax',
        },
    ]

    const longSelfCare = [
        {
            selfCare: 'Do Your Favorite Hobby',
        },
        {
            selfCare: 'Take a Long Thinking Shower',
        },
        {
            selfCare: 'Take a Long Everything Shower',
        },
        {
            selfCare: 'Go Outside',
        },
        {
            selfCare: 'Do a Deep Clean',
        },
        {
            selfCare: 'Spa Time',
        },
        {
            selfCare: 'Spend Time with Loved Ones',
        },
        {
            selfCare: 'Cook a Healthy but Delicious Meal',
        },
        {
            selfCare: 'Read a Book',
        },
        {
            selfCare: 'Take a Bath',
        },
    ]

    const insideActivities = [
        {
            activity: 'Walk on a Treadmill',
            picture: require('../images/activities/walking-on-a-treadmill.png'),
        },
        {
            activity: 'Run on a Treadmill',
            picture: require('../images/activities/run-on-a-treadmill.png'),
        },
        {
            activity: 'Stretching',
            picture: require('../images/activities/stretching.png'),
        },
        {
            activity: 'Yoga',
            picture: require('../images/activities/yoga.png'),
        },
        {
            activity: 'Bike Indoors',
            picture: require('../images/activities/indoor-bike.png'),
        },
        {
            activity: 'Weight Lift',
            picture: require('../images/activities/weight-lift.png'),
        },
        {
            activity: 'Dancing',
            picture: require('../images/activities/dancing.png'),
        },
        {
            activity: 'Indoor Bike',
            picture: require('../images/activities/indoor-bike.png'),
        },
        {
            activity: 'Squats',
            picture: require('../images/activities/squats.png'),
        },
        {
            activity: 'Push-ups',
            picture: require('../images/activities/push-up.png'),
        },
        {
            activity: 'Sit-ups',
            picture: require('../images/activities/sit-up.png'),
        },
        {
            activity: 'Plank',
            picture: require('../images/activities/plank.png'),
        },
        {
            activity: 'Play an Indoor Sport',
            picture: require('../images/activities/indoor-sport.png'),
        },
        {
            activity: 'Follow an Exercise Video',
            picture: require('../images/activities/exercise-video.png'),
        },
    ]
    
    const outsideActivities = [
        {
            activity: 'Walk in the Park',
            picture: require('../images/activities/walking.png'),
        },
        {
            activity: 'Run on a Trail',
            picture: require('../images/activities/run-on-a-trail.png'),
        },
        {
            activity: 'Stretch Outdoors',
            picture: require('../images/activities/stretching.png'),
        },
        {
            activity: 'Do Yoga in the Park',
            picture: require('../images/activities/yoga-in-park.png'),
        },
        {
            activity: 'Ride a Bike',
            picture: require('../images/activities/ride-a-bike.png'),
        },
        {
            activity: 'Play Frisbee',
            picture: require('../images/activities/frisbee.png'),
        },
        {
            activity: 'Go for a Hike',
            picture: require('../images/activities/hike.png'),
        },
        {
            activity: 'Play an Outdoor Sport',
            picture: require('../images/activities/outdoor-sport.png'),
        },
        {
            activity: 'Follow an Exercise Video',
            picture: require('../images/activities/exercise-video.png'),
        },
        {
            activity: 'Go for a Swim',
            picture: require('../images/activities/swim.png'),
        },
        {
            activity: 'Rollerblade or Roller Skate',
            picture: require('../images/activities/rollerblade-skate.png'),
        },
        {
            activity: 'Jump Rope',
            picture: require('../images/activities/jump-rope.png'),
        }
    ];

    useEffect(() => {
        setAudioModeAsync({
            playsInSilentMode: true,
        }).catch((error) => {
            showActivityError('Audio setup');
        });
    }, []);

    const generateRandomNoise = () => {
        if (randomNoise) {
            randomNoise.audio.pause();
            randomNoise.audio.seekTo(0);
        }

        const randomIndex = Math.floor(Math.random() * noises.length);
        setRandomNoise(noises[randomIndex]);
    };

    const generateRandomMusic = () => {
        if (randomMusic) {
            randomMusic.audio.pause();
            randomMusic.audio.seekTo(0);
        }

        const randomIndex = Math.floor(Math.random() * music.length);
        setRandomMusic(music[randomIndex]);
    };

    
    const generateRandomShortSelfCare = () => {
        const randomIndex = Math.floor(Math.random() * shortSelfCare.length);
        setRandomShortSelfCare(shortSelfCare[randomIndex]);
    }

    const generateRandomLongSelfCare = () => {
        const randomIndex = Math.floor(Math.random() * longSelfCare.length);
        setRandomLongSelfCare(longSelfCare[randomIndex]);
    }

    const generateRandomInsideActivity = () => {
        
        const randomIndex = Math.floor(Math.random() * insideActivities.length);
        setRandomInsideActivity(insideActivities[randomIndex]);
    }

    const generateRandomOutsideActivity = () => {
        const randomIndex = Math.floor(Math.random() * outsideActivities.length);
        setRandomOutsideActivity(outsideActivities[randomIndex]);
    }

    const moveCircleForBoxBreathingAnimation = () => {
        moveCircleForBoxBreathingVertically.setValue(0);
        moveCircleForBoxBreathingHorizontally.setValue(0);

        setBoxBreathingTime(4);
        setIsBoxBreathing(true);

        Animated.loop(
            Animated.sequence([
                Animated.timing(moveCircleForBoxBreathingVertically, {
                    toValue: -225,
                    duration: 4000,
                    useNativeDriver: true,
                }),

                Animated.timing(moveCircleForBoxBreathingHorizontally, {
                    toValue: 225,
                    duration: 4000,
                    useNativeDriver: true,
                }),

                Animated.timing(moveCircleForBoxBreathingVertically, {
                    toValue: 0,
                    duration: 4000,
                    useNativeDriver: true,
                }),

                Animated.timing(moveCircleForBoxBreathingHorizontally, {
                    toValue: 0,
                    duration: 4000,
                    useNativeDriver: true,
                }),
            ]),
            { iterations: 15 }
        ).start(({ finished }) => {
            if (finished) {
                setIsBoxBreathing(false);
            }
        });
    };

    const resetBoxBreathingAnimation = () => {
        moveCircleForBoxBreathingVertically.stopAnimation();
        moveCircleForBoxBreathingHorizontally.stopAnimation();

        moveCircleForBoxBreathingVertically.setValue(0);
        moveCircleForBoxBreathingHorizontally.setValue(0);

        setIsBoxBreathing(false);
        setBoxBreathingTime(4);
    };

        useEffect(() => {
            if (!isBoxBreathing) {
                setBoxBreathingTime(4);
                return;
            }

            const interval = setInterval(() => {
                setBoxBreathingTime(prev => prev <= 1 ? 4 : prev - 1);
            }, 1000);

            return () => clearInterval(interval);
        }, [isBoxBreathing]);

        const growCircleForBellyBreathingAnimation = () => {

            setBellyBreathingPhase('Inhale');
            setIsBellyBreathing(true);

            Animated.loop(
                Animated.sequence([
                    Animated.timing(circleSize, {
                        toValue: 3,
                        duration: 4000,
                        useNativeDriver: true,
                    }),

                    Animated.timing(circleSize, {
                        toValue: 1,
                        duration: 4000,
                        useNativeDriver: true,
                    }),
            ]),
            { iterations: 15 }
            ).start(({ finished }) => {
                if (finished) {
                    setIsBellyBreathing(false);
                }
            });
        };

        const resetBellyBreathingAnimation = () => {
            circleSize.stopAnimation();
            circleSize.setValue(1);

            setIsBellyBreathing(false);
            setBellyBreathingPhase('Inhale');
        };

        useEffect(() => {
            if (!isBellyBreathing) {
                setBellyBreathingPhase('Inhale');
                return;
            }

            const interval = setInterval(() => {
                setBellyBreathingPhase(prev => prev === 'Inhale' ? 'Exhale' : 'Inhale');
            }, 4000);

            return () => clearInterval(interval);
        }, [isBellyBreathing]);
        

    return (
        <ScrollView
            style={[style.container, { backgroundColor: '#b71f57' }]}
            contentContainerStyle={style.contentContainer}
            keyboardShouldPersistTaps="handled"
            indicatorStyle='white'
            scrollEnabled={view !== 'doCreativeActivity1' && view !== 'doCreativeActivity2'}
        >

    {/* List All Activities */}
            {view === 'listAllActivities' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>De-stressing Activities</Text>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                            <Pressable 
                                style={[style.activityBody]}
                                onPress={() => { setView('doBreathingActivity'); }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Breathing Activity 🌬️</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                            </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                            <Pressable 
                                style={[style.activityBody]}
                                onPress={() => { setView('doSoundActivity'); }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Sound Activity 🔊</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                            </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                            <Pressable 
                                style={[style.activityBody]}
                                onPress={() => { setView('doCreativeActivity'); }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Creative Activity 🎨</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                            </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                            <Pressable 
                                style={[style.activityBody]}
                                onPress={() => { setView('doPhysicalActivity'); }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Physical Activity 🌅</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                            </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                            <Pressable 
                                style={[style.activityBody]}
                                onPress={() => { setView('doSelfCareActivity'); }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Self-Care Activity 🍵</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                            </Pressable>
                    </View>
                    <Link href="/analysis" asChild>
                        <Pressable style={StyleSheet.flatten([style.button,{ backgroundColor: '#099197', alignSelf: 'center' },])}>
                            <Text style={style.buttonText}>Analysis Page</Text>
                        </Pressable>
                    </Link>
                </View>
            )}

    {/* List Breathing Activities */}
            {view === 'doBreathingActivity' && (

                <View>
                    <Text style={style.header}>Select A Breathing Activity</Text>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]}
                            onPress={() => { setView('doBreathingActivity1'); }}
                        >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Box Breathing</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]}
                            onPress={() => { setView('doBreathingActivity2'); }}
                        >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Belly Breathing</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={{alignItems: 'center', paddingBottom: 75}}>
                        <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('listAllActivities')}>
                            <Text style={style.buttonText}>Back</Text>
                        </Pressable>
                    </View>
                
                </View>
            )}

            {view === 'doBreathingActivity1' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Box Breathing</Text>
                    </View>
                    <View style={style.previewContainerView}>
                        <ScrollView style={[style.activitiesBodyView, { height: 50 }]} indicatorStyle='white'>
                            <Text style={{fontSize: 16, color: '#FFFFFF'}}>
                                Breathe in for 4 seconds, hold for 4 seconds, and breathe out for 4 seconds. This cycle is repeated for 4 minutes.
                            </Text>
                            
                        </ScrollView>

                        <View style={{alignItems: 'center', marginTop: 20}}>
                            <Text style={{fontSize: 16, color: '#FFFFFF', position: 'absolute', top: 145, left: -55, transform: [{rotate: '-90deg'}], fontWeight:'bold', zIndex: 1, elevation: 1}}>Breathe In</Text>
                            <Text style={{fontSize: 16, color: '#FFFFFF', position: 'absolute', top: -5, marginTop: 0, fontWeight:'bold', zIndex: 1, elevation: 1}}>Hold</Text>
                            <Text style={{fontSize: 16, color: '#FFFFFF', position: 'absolute', top: 145, right: -60, transform: [{rotate: '90deg'}], fontWeight:'bold', zIndex: 1, elevation: 1}}>Breathe Out</Text>
                            <Text style={{fontSize: 16, color: '#FFFFFF', position: 'absolute', bottom: 75,  fontWeight:'bold', zIndex: 1, elevation: 1}}>Hold</Text>

                            <View style={{alignItems: 'center', justifyContent:"center", alignSelf: 'center', width: 300, height: 300, marginTop: 20}}>
                                <Animated.View style={[style.boxBreathingCircle, { transform: [{ translateY: moveCircleForBoxBreathingVertically }, { translateX: moveCircleForBoxBreathingHorizontally }] }]}/>
                                <View style={[style.boxBreathingBox, {alignItems: 'center', justifyContent:"center"}]}>
                                <Text style={{ color: "#FFFFFF", fontSize: 45, fontWeight: "bold", textAlign: "center" }}>
                                    {boxBreathingTime}
                                </Text>
                            </View>
                        </View>
                            <View style={{alignItems: 'center', marginTop: 40}}>
                                <Pressable disabled={isBoxBreathing} style={[style.button, { backgroundColor: '#099197' }]} 
                                            onPress={() =>{ 
                                            try {
                                                moveCircleForBoxBreathingAnimation();
                                            } catch (error) {
                                                showActivityError('Box breathing activity');
                                            }
                                        }}>
                                    <Text style={style.buttonText}>Start Box Breathing Activity</Text>
                                </Pressable>
                            </View>
                        </View>

                        <View style={{alignItems: 'center', paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]}  onPress={() => {setIsBoxBreathing(false); setView('doBreathingActivity'); resetBoxBreathingAnimation();}}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}
            {view === 'doBreathingActivity2' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Belly Breathing</Text>
                    </View>
                    <View style={style.previewContainerView}>
                        <ScrollView style={[style.activitiesBodyView, { height: 100 }]} indicatorStyle='white'>
                            <Text style={{fontSize: 16, color: '#FFFFFF'}}>
                                Lie on your back and place one hand on your chest and the other on your belly. Breathe in deeply through your nose, allowing your belly to rise, and exhale slowly through your mouth. Focus on your hand on your belly to feel the rise and fall for 4 minutes.
                            </Text>
                        </ScrollView>

                        <View style={{alignItems: 'center', justifyContent:"center", marginTop: 20, width: 275, height: 275}}>
                            <Animated.View style={[style.bellyBreathingCircle, { transform: [{ scale: circleSize }], position:"absolute"}]}/>
                            <Text style={{
                                color: "#FFFFFF",
                                fontSize: 25,
                                fontWeight: "bold",
                                textAlign: "center"
                            }}>
                                {bellyBreathingPhase}
                            </Text>
                        </View>
                            <View style={{alignItems: 'center', marginTop: 20}}>
                                <Pressable style={[style.button, { backgroundColor: '#099197' }]} disabled={isBellyBreathing} onPress={() => { try { growCircleForBellyBreathingAnimation(); } catch (error) { showActivityError('Belly breathing activity'); }}}>
                                    <Text style={style.buttonText}>Start Belly Breathing Activity</Text>
                                </Pressable>
                            </View>
                        

                        <View style={{alignItems: 'center', paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => {setIsBellyBreathing(false); setView('doBreathingActivity'); resetBellyBreathingAnimation();}}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}

    {/* List Sound Activities */}
            {view === 'doSoundActivity' && (

                <View>
                    <Text style={style.header}>Select A Sound Activity</Text>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]} onPress={() => { try { generateRandomMusic(); setView('doSoundActivity1'); setShouldPlayMusic(true); } catch (error) { showActivityError('Music activity'); }}}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Music</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]} onPress={() => { try { generateRandomNoise(); setView('doSoundActivity2'); setShouldPlayNoise(true); } catch (error) { showActivityError('Noise activity'); }}} >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Noises</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={{alignItems: 'center', paddingBottom: 75}}>
                        <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('listAllActivities')}>
                            <Text style={style.buttonText}>Back</Text>
                        </Pressable>
                    </View>
                
                </View>
            )}

            {view === 'doSoundActivity1' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Music</Text>
                    </View>
                    <View style={[style.previewContainerView, { minHeight: 150, justifyContent: 'space-between'}]}>
                        <ScrollView style={[style.activitiesBodyView, { height: 60, flexGrow: 0 }]} indicatorStyle='white'>
                            {randomMusic && (
                                <View style={{ alignItems: 'center' }}>
                                    <Text style={{ fontSize: 20, color: '#FFFFFF' }}>
                                        {randomMusic.name}
                                    </Text>
                                </View>
                            )}
                        </ScrollView>

                            <View style={{ alignItems: 'center', marginTop: 20, width: '90%' }}>

                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                                    <Text style={{ color: '#FFFFFF' }}>
                                        {formatTime(playerStatus.currentTime)}
                                    </Text>

                                    <Text style={{ color: '#FFFFFF' }}>
                                        {formatTime(playerStatus.duration)}
                                    </Text>
                                </View>

                                <Slider
                                    style={{ width: '100%', height: 40}}
                                    minimumValue={0}
                                    maximumValue={playerStatus.duration || 1}
                                    value={playerStatus.currentTime}
                                    onSlidingComplete={(value) => {
                                        try {
                                            selectedPlayer.seekTo(value);
                                        } catch (error) {
                                            showActivityError('Music activity');
                                        }
                                    }}                                    
                                    minimumTrackTintColor="#FFFFFF"
                                    maximumTrackTintColor="#888888"
                                    thumbTintColor="#FFFFFF"
                                />

                                <View style={{ flexDirection: 'row', gap: 15 }}>
                                    <Pressable
                                        disabled={!randomMusic}
                                        style={[style.button, { backgroundColor: '#099197' }]}
                                        onPress={() => {
                                            try {
                                                selectedPlayer.seekTo(0);
                                                selectedPlayer.play();
                                            } catch (error) {
                                                showActivityError('Music activity');
                                            }
                                        }}>
                                        <Text style={style.buttonText}>↻</Text>
                                    </Pressable>

                                    <Pressable
                                        style={[style.button, { backgroundColor: '#099197' }]}
                                        onPress={() => {
                                            try {
                                                if (playerStatus.playing) {
                                                    setShouldPlayMusic(false);
                                                    selectedPlayer.pause();
                                                } else {
                                                    setShouldPlayMusic(true);
                                                    selectedPlayer.play();
                                                }
                                            } catch (error) {
                                                showActivityError('Music activity');
                                            }
                                        }}>
                                        <Text style={style.buttonText}>
                                            {playerStatus.playing ? '| |' : '▶︎'}
                                        </Text>
                                    </Pressable>
                                </View>

                            </View>





                            
                            <Pressable style={[style.button, { backgroundColor: '#099197', marginTop: 20 }]} 
                                        onPress={() => {
                                            try {
                                                setShouldPlayMusic(true);
                                                generateRandomMusic();
                                            } catch (error) {
                                                showActivityError('Music activity');
                                            }
                                        }}>
                                <Text style={style.buttonText}>Generate New Music</Text>
                            </Pressable>


                        <View style={{alignItems: 'center', paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('doSoundActivity')}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}
            {view === 'doSoundActivity2' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Noises</Text>
                    </View>
                    <View style={[style.previewContainerView, { minHeight: 150, justifyContent: 'space-between'}]}>
                        <ScrollView style={[style.activitiesBodyView, { height: 60, flexGrow: 0 }]} indicatorStyle='white'>
                            {randomNoise && (
                                <View style={{ alignItems: 'center' }}>
                                    <Text style={{ fontSize: 20, color: '#FFFFFF' }}>
                                        {randomNoise.name}
                                    </Text>
                                </View>
                            )}
                        </ScrollView>

                            <View style={{ alignItems: 'center', marginTop: 20, width: '90%' }}>

                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                                    <Text style={{ color: '#FFFFFF' }}>
                                        {formatTime(playerStatus2.currentTime)}
                                    </Text>

                                    <Text style={{ color: '#FFFFFF' }}>
                                        {formatTime(playerStatus2.duration)}
                                    </Text>
                                </View>

                                <Slider
                                    style={{ width: '100%', height: 40}}
                                    minimumValue={0}
                                    maximumValue={playerStatus2.duration || 1}
                                    value={playerStatus2.currentTime}
                                    onSlidingComplete={(value) => {
                                        try {
                                            selectedPlayer2.seekTo(value);
                                        } catch (error) {
                                            showActivityError('Noise activity');
                                        }
                                    }}                                  
                                    minimumTrackTintColor="#FFFFFF"
                                    maximumTrackTintColor="#888888"
                                    thumbTintColor="#FFFFFF"
                                />

                                <View style={{ flexDirection: 'row', gap: 15 }}>
                                    <Pressable
                                        disabled={!randomNoise}
                                        style={[style.button, { backgroundColor: '#099197' }]}
                                        onPress={() => {
                                            try {
                                                selectedPlayer2.seekTo(0);
                                                selectedPlayer2.play();
                                            } catch (error) {
                                                showActivityError('Noise activity');
                                            }
                                        }}>
                                        <Text style={style.buttonText}>↻</Text>
                                    </Pressable>

                                    <Pressable
                                        style={[style.button, { backgroundColor: '#099197' }]}
                                        onPress={() => {
                                            try {
                                                if (playerStatus2.playing) {
                                                    setShouldPlayNoise(false);
                                                    selectedPlayer2.pause();
                                                } else {
                                                    setShouldPlayNoise(true);
                                                    selectedPlayer2.play();
                                                }
                                            } catch (error) {
                                                showActivityError('Noise activity');
                                            }
                                        }}>
                                        <Text style={style.buttonText}>
                                            {playerStatus2.playing ? '| |' : '▶︎'}
                                        </Text>
                                    </Pressable>
                                </View>

                            </View>

                            <Pressable style={[style.button, { backgroundColor: '#099197', marginTop: 20 }]} 
                                        onPress={() => {
                                            try {
                                                setShouldPlayNoise(true);
                                                generateRandomNoise();
                                            } catch (error) {
                                                showActivityError('Noise activity');
                                            }
                                        }}>
                                <Text style={style.buttonText}>Generate New Noises</Text>
                            </Pressable>


                        <View style={{alignItems: 'center', paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('doSoundActivity')}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}

    {/* List Creative Activities */}
            {view === 'doCreativeActivity' && (

                <View>
                    <Text style={style.header}>Select A Creative Activity</Text>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]}
                                onPress={() => {
                                    setColorOption("black");
                                    setView('doCreativeActivity1');
                                }}                        
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Bright Colors Drawing</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]}
                                onPress={() => {
                                    setColorOption("black");
                                    setView('doCreativeActivity2');
                                }}                        
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Pastel Colors Drawing</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={{alignItems: 'center', paddingBottom: 75}}>
                        <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('listAllActivities')}>
                            <Text style={style.buttonText}>Back</Text>
                        </Pressable>
                    </View>
                
                </View>
            )}

            {view === 'doCreativeActivity1' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Bright Colors Drawing</Text>
                    </View>
                    <View style={style.previewContainerView}>
                        <ScrollView style={[style.activitiesBodyView, { height: 50}]} indicatorStyle='white'>
                            <Text style={{fontSize: 16, color: '#FFFFFF'}}>
                                Ex. Draw your favorite animal using your favorite colors. Focus on the details and let your creativity flow.                            
                            </Text>
                        </ScrollView>

                        <View style={style.svgContainer} onStartShouldSetResponder={() => true} onMoveShouldSetResponder={() => true} onResponderMove={onTouchMove} onResponderRelease={onTouchEnd} onResponderTerminate={onTouchEnd}>
                            <Svg style={{ flex: 1 }}>
                                {paths.map((item, index) => (
                                    <Path
                                        key={`path-${index}`}
                                        d={item.points.join(' ')}
                                        stroke={item.color}
                                        fill="transparent"
                                        strokeWidth={3}
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                    />
                                ))}

                                <Path
                                  d={currentPath.join(' ')}
                                  stroke={colorOption}
                                  fill="transparent"
                                  strokeWidth={3}
                                  strokeLinejoin='round'
                                  strokeLinecap='round'

                                
                                />
                                                             

                            </Svg>

                        </View>
                        <View style={{flexDirection: "row", gap: 5}}>
                            <Pressable style={[style.colorCircle, { backgroundColor: "red" }]} onPress={() => changeColor("red")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "orange" }]} onPress={() => changeColor("orange")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "yellow" }]} onPress={() => changeColor("yellow")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "green" }]} onPress={() => changeColor("green")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "blue" }]} onPress={() => changeColor("blue")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "indigo" }]} onPress={() => changeColor("indigo")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "violet" }]} onPress={() => changeColor("violet")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "pink" }]} onPress={() => changeColor("pink")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "white" }]} onPress={() => changeColor("white")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "gray" }]} onPress={() => changeColor("gray")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "black" }]} onPress={() => changeColor("black")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "brown" }]} onPress={() => changeColor("brown")}/>
                        </View>

                        <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={handleClearButtonClick}>
                            <Text style={style.buttonText}>Clear</Text>
                        </Pressable>

                        <View style={{alignItems: 'center', paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => { handleClearButtonClick(); setView('doCreativeActivity');}}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}
            {view === 'doCreativeActivity2' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Pastel Colors Drawing</Text>
                    </View>
                    <View style={style.previewContainerView}>
                        <ScrollView style={[style.activitiesBodyView, { height: 50}]} indicatorStyle='white'>
                            <Text style={{fontSize: 16, color: '#FFFFFF'}}>
                                Ex. Draw a flower using your favorite colors. Focus on the details and let your creativity flow.
                            </Text>
                        </ScrollView>

                        <View style={style.svgContainer} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} onStartShouldSetResponder={() => true} onMoveShouldSetResponder={() => true}>
                            <Svg style={{ flex: 1 }}>
                                {paths.map((item, index) => (
                                    <Path
                                        key={`path-${index}`}
                                        d={item.points.join(' ')}
                                        stroke={item.color}
                                        fill="transparent"
                                        strokeWidth={3}
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                    />
                                ))}

                                <Path
                                  d={currentPath.join(' ')}
                                  stroke={colorOption}
                                  fill="transparent"
                                  strokeWidth={3}
                                  strokeLinejoin='round'
                                  strokeLinecap='round'

                                
                                />
                                                             

                            </Svg>

                        </View>
                        <View style={{flexDirection: "row", gap: 5}}>
                            <Pressable style={[style.colorCircle, { backgroundColor: "lightcoral" }]} onPress={() => changeColor("lightcoral")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "lightsalmon" }]} onPress={() => changeColor("lightsalmon")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "lightyellow" }]} onPress={() => changeColor("lightyellow")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "lightgreen" }]} onPress={() => changeColor("lightgreen")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "lightblue" }]} onPress={() => changeColor("lightblue")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "slateblue" }]} onPress={() => changeColor("slateblue")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "plum" }]} onPress={() => changeColor("plum")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "lightpink" }]} onPress={() => changeColor("lightpink")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "white" }]} onPress={() => changeColor("white")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "gray" }]} onPress={() => changeColor("gray")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "black" }]} onPress={() => changeColor("black")}/>
                            <Pressable style={[style.colorCircle, { backgroundColor: "tan" }]} onPress={() => changeColor("tan")}/>
                        </View>

                        <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={handleClearButtonClick}>
                            <Text style={style.buttonText}>Clear</Text>
                        </Pressable>

                        <View style={{alignItems: 'center', paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => { handleClearButtonClick(); setView('doCreativeActivity');}}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}

    {/* List Physical Activities */}
            {view === 'doPhysicalActivity' && (

                <View>
                    <Text style={style.header}>Select A Physical Activity</Text>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]}
                            onPress={() => {
                                try {
                                    generateRandomInsideActivity();
                                    setView('doPhysicalActivity1');
                                } catch (error) {
                                    showActivityError('Indoor physical activity');
                                }
                            }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Indoor Physical Activities</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]}
                            onPress={() => {
                                try {
                                    generateRandomOutsideActivity();
                                    setView('doPhysicalActivity2');
                                } catch (error) {
                                    showActivityError('Outdoor physical activity');
                                }
                            }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Outdoor Physical Activities</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={{alignItems: 'center', paddingBottom: 75}}>
                        <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('listAllActivities')}>
                            <Text style={style.buttonText}>Back</Text>
                        </Pressable>
                    </View>
                
                </View>
            )}

            {view === 'doPhysicalActivity1' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Indoor Physical Activities</Text>
                    </View>
                    <View style={[style.previewContainerView]}>
                        <ScrollView style={[style.activitiesBodyView]} indicatorStyle='white'>
                            {randomInsideActivity && (
                                
                                <View style={{alignItems: 'center'}}>
                                    <Text style={{fontSize: 16, color: '#FFFFFF', paddingBottom: 30, fontWeight: 'bold'}}>
                                        {randomInsideActivity && randomInsideActivity.activity ? randomInsideActivity.activity : 'No activity generated'}
                                    </Text>
                                    <View style={{ width: 250, height: 250, marginBottom: 20, alignItems: 'center', justifyContent: 'center' }}>
                                        <Image source={require('../images/activities/frame.png')} style={{ width: 300, height: 300, resizeMode: 'contain', position: 'absolute'}} />
                                        <Image source={randomInsideActivity.picture} style={{ width: 200, height: 200, marginBottom: 20, resizeMode: 'contain', position: 'absolute' }} />
                                    </View>
                                </View>
                            )} 
                            <Pressable style={[style.button, { backgroundColor: '#099197', marginTop: 20 }]} 
                                        onPress={() => {
                                            try {
                                                generateRandomInsideActivity();
                                            } catch (error) {
                                                showActivityError('Indoor physical activity');
                                            }
                                        }}>
                                <Text style={[style.buttonText, {alignItems: 'flex-end'}]}>Generate New Activity</Text>
                            </Pressable>
                        </ScrollView>



                        <View style={{alignItems: 'center', paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('doPhysicalActivity')}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}
            {view === 'doPhysicalActivity2' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Outdoor Physical Activities</Text>
                    </View>
                    <View style={[style.previewContainerView]}>
                        <ScrollView style={[style.activitiesBodyView]} indicatorStyle='white'>
                            {randomOutsideActivity && (
                                
                                <View style={{alignItems: 'center'}}>
                                    <Text style={{fontSize: 16, color: '#FFFFFF', paddingBottom: 30, fontWeight: 'bold'}}>
                                        {randomOutsideActivity && randomOutsideActivity.activity ? randomOutsideActivity.activity : 'No activity generated'}
                                    </Text>
                                    <View style={{ width: 250, height: 250, marginBottom: 20, alignItems: 'center', justifyContent: 'center' }}>
                                        <Image source={require('../images/activities/frame.png')} style={{ width: 300, height: 300, resizeMode: 'contain', position: 'absolute'}} />
                                        <Image source={randomOutsideActivity.picture} style={{ width: 200, height: 200, marginBottom: 20, resizeMode: 'contain', position: 'absolute' }} />
                                    </View>
                                
                                </View>
                            )} 
                            <Pressable style={[style.button, { backgroundColor: '#099197', marginTop: 20 }]} 
                                        onPress={() => {
                                            try {
                                                generateRandomOutsideActivity();
                                            } catch (error) {
                                                showActivityError('Outdoor physical activity');
                                            }
                                        }}>
                                <Text style={style.buttonText}>Generate New Activity</Text>
                            </Pressable>
                        </ScrollView>
                        <View style={{alignItems: 'center', paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('doPhysicalActivity')}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}

        {/* List Self-Care Activities */}
            {view === 'doSelfCareActivity' && (

                <View>
                    <Text style={style.header}>Select A Self-Care Activity</Text>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]}
                            onPress={() => {
                                try {
                                    generateRandomShortSelfCare();
                                    resetTimer();
                                    setView('doSelfCareActivity1');
                                } catch (error) {
                                    showActivityError('Short self-care activity');
                                }
                            }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Short Self-Care Activities</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={[style.previewContainer, {paddingTop: 10}]}>
                        <Pressable 
                            style={[style.activityBody]}
                            onPress={() => {
                                try {
                                    generateRandomLongSelfCare();
                                    resetTimer();
                                    setView('doSelfCareActivity2');
                                } catch (error) {
                                    showActivityError('Long self-care activity');
                                }
                            }}
                        >
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingHorizontal: 10 }}>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>Long Self-Care Activities</Text>
                                    <Text style={{fontSize: 20, color: '#FFFFFF'}}>➔</Text>
                                </View>
                        </Pressable>
                    </View>
                    <View style={{alignItems: 'center', paddingBottom: 75}}>
                        <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('listAllActivities')}>
                            <Text style={style.buttonText}>Back</Text>
                        </Pressable>
                    </View>
                
                </View>
            )}

            {view === 'doSelfCareActivity1' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Short Self-Care Activities</Text>
                    </View>
                        <View style={[style.previewContainerView, { minHeight: 550, justifyContent: 'space-between'}]}> 
                            <View style={{alignItems: 'center'}}>                    
                                <ScrollView style={[style.activitiesBodyView, { height: 135, flexGrow: 0 }]} indicatorStyle='white'>
                                {randomShortSelfCare && (
                                    
                                    <View style={{alignItems: 'center'}}>
                                        <Text style={{fontSize: 16, color: '#FFFFFF', paddingBottom: 30, fontWeight: 'bold'}}>
                                            {randomShortSelfCare && randomShortSelfCare.selfCare ? randomShortSelfCare.selfCare : 'No activity generated'}
                                        </Text>
                                    </View>
                                )} 
                                <Pressable style={[style.button, { backgroundColor: '#099197', marginTop: 0}]} 
                                            onPress={() => {
                                                try {
                                                    generateRandomShortSelfCare();
                                                } catch (error) {
                                                    showActivityError('Short self-care activity');
                                                }
                                            }}>
                                    <Text style={style.buttonText}>Generate New Activity</Text>
                                </Pressable>
                        

                                </ScrollView>
                            </View>   
                        <View style={{alignItems: 'center', marginTop: 20}}>
                            <View style={[style.timerCircle, { position: 'absolute', alignItems: 'center', justifyContent: 'center' }]}/>
                            <View style={{alignItems: 'center'}}>
                                
                                <CountdownCircleTimer
                                    key={timerKey}
                                    isPlaying={isPlaying && appIsActive}
                                    duration={900}
                                    size={200}
                                    colors={["#112f2c", "#96d1aa", "#099197", "#b71f57"]}
                                    colorsTime={[900, 450, 225, 0]}
                                    onComplete={() => {
                                        setTimerFinished(true);
                                        setIsPlaying(false);

                                        try {
                                            alarmPlayer.seekTo(0);
                                            alarmPlayer.play();
                                        } catch (error) {
                                            showActivityError('Self-care timer alarm');
                                        }

                                        return { shouldRepeat: false };
                                    }}
                                    updateInterval={1}
                                >
                                    {({ remainingTime, color }) => {
                                        const minutes = Math.floor(remainingTime / 60);
                                        const seconds = remainingTime % 60;

                                        return (
                                            <Text style={{ color, fontSize: 50, fontWeight: 'bold' }}>
                                                {minutes}:{String(seconds).padStart(2, '0')}
                                            </Text>
                                        );
                                    }}
                                </CountdownCircleTimer>
                                <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={toggleTimer}>
                                    <Text style={style.buttonText}>
                                        {timerFinished ? 'Restart Timer' : isPlaying ? 'Pause Timer' : 'Play Timer'}
                                    </Text>
                                </Pressable>
                            </View>
                        </View>
                        <View style={{alignItems: 'center', marginTop: 20, paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('doSelfCareActivity')}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}
            {view === 'doSelfCareActivity2' && (
                <View>
                    <View style={{alignItems: 'center'}}>
                        <Text style={style.header}>Long Self-Care Activities</Text>
                    </View>
                        <View style={[style.previewContainerView, { minHeight: 550, justifyContent: 'space-between'}]}> 
                            <View style={{alignItems: 'center'}}>                    
                                <ScrollView style={[style.activitiesBodyView, { height: 135, flexGrow: 0 }]} indicatorStyle='white'>
                                {randomLongSelfCare && (
                                    
                                    <View style={{alignItems: 'center'}}>
                                        <Text style={{fontSize: 16, color: '#FFFFFF', paddingBottom: 30, fontWeight: 'bold'}}>
                                            {randomLongSelfCare && randomLongSelfCare.selfCare ? randomLongSelfCare.selfCare : 'No activity generated'}
                                        </Text>
                                    </View>
                                )} 
                                <Pressable style={[style.button, { backgroundColor: '#099197', marginTop: 0}]} 
                                            onPress={() => {
                                                try {
                                                    generateRandomLongSelfCare();
                                                } catch (error) {
                                                    showActivityError('Long self-care activity');
                                                }
                                            }}>
                                    <Text style={style.buttonText}>Generate New Activity</Text>
                                </Pressable>
                        

                                </ScrollView>
                            </View>   
                        <View style={{alignItems: 'center', marginTop: 20}}>
                            <View style={[style.timerCircle, { position: 'absolute', alignItems: 'center', justifyContent: 'center' }]}/>
                            <View style={{alignItems: 'center'}}>
                                
                                <CountdownCircleTimer
                                    key={timerKey}
                                    isPlaying={isPlaying && appIsActive}
                                    duration={1800}
                                    size={200}
                                    colors={["#112f2c", "#96d1aa", "#099197", "#b71f57"]}
                                    colorsTime={[1800, 900, 450, 0]}
                                    onComplete={() => {
                                        setTimerFinished(true);
                                        setIsPlaying(false);

                                        try {
                                            alarmPlayer.seekTo(0);
                                            alarmPlayer.play();
                                        } catch (error) {
                                            showActivityError('Self-care timer alarm');
                                        }

                                        return { shouldRepeat: false };
                                    }}
                                    updateInterval={1}
                                >
                                    {({ remainingTime, color }) => {
                                        const minutes = Math.floor(remainingTime / 60);
                                        const seconds = remainingTime % 60;

                                        return (
                                            <Text style={{ color, fontSize: 50, fontWeight: 'bold' }}>
                                                {minutes}:{String(seconds).padStart(2, '0')}
                                            </Text>
                                        );
                                    }}
                                </CountdownCircleTimer>

                                <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={toggleTimer}>
                                    <Text style={style.buttonText}>
                                        {timerFinished ? 'Restart Timer' : isPlaying ? 'Pause Timer' : 'Play Timer'}
                                    </Text>
                                </Pressable>
                            </View>
                        </View>
                        <View style={{alignItems: 'center', marginTop: 20, paddingBottom: 75}}>
                            <Pressable style={[style.button, { backgroundColor: '#099197' }]} onPress={() => setView('doSelfCareActivity')}>
                                <Text style={style.buttonText}>Back</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}
      </ScrollView>
    
  );
};