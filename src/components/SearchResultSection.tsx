import useFetch from '@/hooks/useFetch';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import BrowsingCard from './BrowsingCard';
import musicImg from '@/assets/browsing_images/music.jpg'
import podcastImg from '@/assets/browsing_images/podcast.jpg'
import liveEventsImg from '@/assets/browsing_images/live-events.jpg'
import madeForYouImg from '@/assets/browsing_images/made-for-you.jpg'
import newReleaseImg from '@/assets/browsing_images/new-release.jpg'
import rainMonsoonImg from '@/assets/browsing_images/rain-monsoon.jpg'
import hindiImg from '@/assets/browsing_images/hindi.jpg'
import telegu from '@/assets/browsing_images/telegu.jpg'
import punjabi from '@/assets/browsing_images/punjabi.jpg'
import charts from '@/assets/browsing_images/charts.jpg'
import podcastCharts from '@/assets/browsing_images/podcastCharts.jpeg'
import videoPodcast from '@/assets/browsing_images/videoPodcast.jpg'
import businessTechnology from '@/assets/browsing_images/business_technology.jpg'
import tamil from '@/assets/browsing_images/tamil.jpg'
import malayalam from '@/assets/browsing_images/malayalam.jpg'
import bhojpuri from '@/assets/browsing_images/bhojpuri.jpg'
import ghazals from '@/assets/browsing_images/ghazals.jpg'
import discover from '@/assets/browsing_images/discover.jpeg'
import summer from '@/assets/browsing_images/summer.jpg'
import pop from '@/assets/browsing_images/pop.jpg'
import indie from '@/assets/browsing_images/indie.jpg'
import love from '@/assets/browsing_images/love.jpg'
import trending from '@/assets/browsing_images/trending.jpg'
import mood from '@/assets/browsing_images/mood.jpg'
import party from '@/assets/browsing_images/party.jpg'
import hipHop from '@/assets/browsing_images/hip-hop.jpg'
import danceElectronic from '@/assets/browsing_images/dance-electronic.jpg'
import student from '@/assets/browsing_images/student.jpg'
import chill from '@/assets/browsing_images/chill.jpg'
import gaming from '@/assets/browsing_images/gaming.jpg'
import kPop from '@/assets/browsing_images/k-pop.jpg'
import workout from '@/assets/browsing_images/workout.jpg'
import radar from '@/assets/browsing_images/radar.jpg'
import equal from '@/assets/browsing_images/equal.jpg'
import freshFinds from '@/assets/browsing_images/fresh-finds.jpg'
import rock from '@/assets/browsing_images/rock.jpg'
import sleep from '@/assets/browsing_images/sleep.jpg'
import indianClassical from '@/assets/browsing_images/indian-classical.jpg'
import instrumental from '@/assets/browsing_images/instrumental.jpg'
import atHome from '@/assets/browsing_images/athome.jpg'
import country from '@/assets/browsing_images/country.jpg'
import classical from '@/assets/browsing_images/classical.jpg'
import focus from '@/assets/browsing_images/focus.jpg'
import disney from '@/assets/browsing_images/disney.jpg'
import soul from '@/assets/browsing_images/soul.jpg'
import kidsFamily from '@/assets/browsing_images/kids-family.jpg'
import anime from '@/assets/browsing_images/anime.jpg'
import tvMovies from '@/assets/browsing_images/tv-movies.jpg'
import cookingDining from '@/assets/browsing_images/cooking-dining.jpg'
import travel from '@/assets/browsing_images/travel.jpg'
import netflix from '@/assets/browsing_images/netflix.jpg'
import glow from '@/assets/browsing_images/glow.jpg'
import musicTalk from '@/assets/browsing_images/music-talk.jpg'
import tastemakers from '@/assets/browsing_images/tastemakers.png'
import Error from '@/components/Error'
import { addAudio } from '@/redux/slices/audioSlice';
import { FaPlay } from 'react-icons/fa6';
import Link from 'next/link';
import { Clock3 } from 'lucide-react';
import CardCollection from './CardCollection';
import Loading3 from './Loading3';

type SearchResultSectionProp = {
    showCard: boolean,
    setShowCard: any,
}

const SearchResultSection: React.FC<SearchResultSectionProp> = ({ showCard, setShowCard }) => {

    interface item {
        title: string,
        src: any,
        bgColor: string,
    }

    const items: item[] = [
        {
            title: 'Music',
            src: musicImg,
            bgColor: '#dc148c'
        },
        {
            title: 'Podcast',
            src: podcastImg,
            bgColor: '#006450'
        },
        {
            title: 'Live Events',
            src: liveEventsImg,
            bgColor: '#8400e7'
        }
    ]

    const items2: (item | undefined)[] = [
        {
            title: 'Made For You',
            src: madeForYouImg,
            bgColor: '#1e3264'
        },
        {
            title: 'New Release',
            src: newReleaseImg,
            bgColor: '#608108'
        },
        {
            title: 'Rain & Monsoon',
            src: rainMonsoonImg,
            bgColor: '#006450'
        },
        {
            title: 'Hindi',
            src: hindiImg,
            bgColor: '#dc148c'
        },
        {
            title: 'Telegu',
            src: telegu,
            bgColor: '#ba5d07'
        },
        {
            title: 'Punjabi',
            src: punjabi,
            bgColor: '#b02897'
        },
        {
            title: 'Charts',
            src: charts,
            bgColor: '#8d67ab'
        },
        {
            title: 'Podcast Charts',
            src: podcastCharts,
            bgColor: '#0d73ec'
        },
        {
            title: 'Video Podcasts',
            src: videoPodcast,
            bgColor: '#e13300'
        },
        {
            title: 'Business & Technology',
            src: businessTechnology,
            bgColor: '#777777'
        },
        {
            title: 'Tamil',
            src: tamil,
            bgColor: '#ba5d07'
        },
        {
            title: 'Malayalam',
            src: malayalam,
            bgColor: '#477d95'
        },
        {
            title: 'Bhojpuri',
            src: bhojpuri,
            bgColor: '#e13300'
        },
        ,
        {
            title: 'Ghazals',
            src: ghazals,
            bgColor: '#777777'
        },
        {
            title: 'Discover',
            src: discover,
            bgColor: '#8d67ab'
        },
        {
            title: 'Summer',
            src: summer,
            bgColor: '#27856a'
        },
        {
            title: 'Pop',
            src: pop,
            bgColor: '#477d95'
        },
        {
            title: 'Indie',
            src: indie,
            bgColor: '#e91429'
        },
        {
            title: 'Love',
            src: love,
            bgColor: '#dc148c'
        },
        {
            title: 'Trending',
            src: trending,
            bgColor: '#b02897'
        },
        {
            title: 'Mood',
            src: mood,
            bgColor: '#e1118c'
        },
        {
            title: 'Party',
            src: party,
            bgColor: '#8d67ab'
        },
        {
            title: 'Hip-Hop',
            src: hipHop,
            bgColor: '#477d95'
        },
        {
            title: 'Dance/Electronic',
            src: danceElectronic,
            bgColor: '#477d95'
        },
        {
            title: 'Student',
            src: student,
            bgColor: '#af2896'
        },
        {
            title: 'Chill',
            src: chill,
            bgColor: '#b06239'
        },
        {
            title: 'Gaming',
            src: gaming,
            bgColor: '#e8115b'
        },
        {
            title: 'K-pop',
            src: kPop,
            bgColor: '#e61e32'
        },
        {
            title: 'Workout',
            src: workout,
            bgColor: '#777777'
        },
        {
            title: 'Radar',
            src: radar,
            bgColor: '#a56752'
        },
        {
            title: 'EQUAL',
            src: equal,
            bgColor: '#148a08'
        },
        {
            title: 'Fresh Finds',
            src: freshFinds,
            bgColor: '#ff0090'
        },
        {
            title: 'Rock',
            src: rock,
            bgColor: '#006450'
        },
        {
            title: 'Sleep',
            src: sleep,
            bgColor: '#1e3264'
        },
        {
            title: 'Indian Classical',
            src: indianClassical,
            bgColor: '#7d4b32'
        },
        {
            title: 'Instrumental',
            src: instrumental,
            bgColor: '#537aa1'
        },
        {
            title: 'At Home',
            src: atHome,
            bgColor: '#777777'
        },
        {
            title: 'Country',
            src: country,
            bgColor: '#d84000'
        },
        {
            title: 'Classical',
            src: classical,
            bgColor: '#7d4b32'
        },
        {
            title: 'Focus',
            src: focus,
            bgColor: '#a56752'
        },
        {
            title: 'Disney',
            src: disney,
            bgColor: '#2d46b9'
        },
        {
            title: 'Soul',
            src: soul,
            bgColor: '#dc148c'
        },
        {
            title: 'Kids & Family',
            src: kidsFamily,
            bgColor: '#0d73ec'
        },

        {
            title: 'Anime',
            src: anime,
            bgColor: '#0d73ec'
        },
        {
            title: 'TV & Movies',
            src: tvMovies,
            bgColor: '#148a08'
        },
        {
            title: 'Cooking & Dining',
            src: cookingDining,
            bgColor: '#ba5d07'
        },
        {
            title: 'Travel',
            src: travel,
            bgColor: '#0d72ed'
        },
        {
            title: 'Netflix',
            src: netflix,
            bgColor: '#e61e32'
        },
        {
            title: 'GLOW',
            src: glow,
            bgColor: '#0d73ec'
        },
        {
            title: 'Music + Talk',
            src: musicTalk,
            bgColor: '#ff4632'
        },
        {
            title: 'Tastemakers',
            src: tastemakers,
            bgColor: '#e8115b'
        }
    ];

    const inputValue = useSelector((state:any) => state.input.value);
    console.log(inputValue)

    useEffect(() => {
        if (inputValue === '') {
            setShowCard(true);
        } else {
            setShowCard(false)
        }
        console.log(inputValue);
    }, [inputValue]);


    const url: any = inputValue !== ""
        ? `https://discoveryprovider2.audius.co/v1/tracks/search?query=${inputValue}&app_name=MyApp`
        : null;

    const { data, error, loading } = useFetch(url);
    console.log(data);


    const dispatch = useDispatch();

    const dispatchAudio = () => {
        dispatch(addAudio(data[0]));
    }

    function formatDate(dateString: string): string {
        const date: Date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = { month: "long", day: "numeric", year: "numeric" };
        return date.toLocaleDateString("en-US", options);
    }

    const formatTime = (time: number) => {
        const mins = Math.floor(time / 60)
        const secs = Math.floor(time % 60)
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    if ((!loading && !showCard) && (!data || data.length === 0)) {
        return <div className='flex items-center justify-center flex-col gap-2 min-h-[70vh]'>
            <h1 className='sportifyBold text-[28px] text-center px-5'>Couldn't find anything matching your search.</h1>
        </div>
    }


    return (
        <>
            {showCard ?
                <div className='flex flex-col gap-10 py-4 sm:px-6 px-3 pt-15 md:pb-0 pb-30'>
                    {showCard && <div className='flex flex-col gap-5'>
                        <h1 className="text-[22px] sportifyBold">Start browsing</h1>
                        <div className='grid lg:grid-cols-4 sm:grid-cols-3 grid-cols-2 items-center sm:gap-6 gap-3'>
                            {items.map((value, index) => {
                                return <BrowsingCard key={index} title={value.title} src={value.src} bgColor={value.bgColor} />
                            })}
                        </div>
                    </div>
                    }
                    {showCard && <div className='flex flex-col gap-5'>
                        <h1 className="text-[22px] sportifyBold">Browse all</h1>
                        <div className='grid lg:grid-cols-4 sm:grid-cols-3 grid-cols-2 items-center sm:gap-6 gap-3'>
                            {items2.map((value:any, index:number) => {
                                return <BrowsingCard key={index} title={value.title} src={value.src} bgColor={value.bgColor} />
                            })}
                        </div>
                    </div>
                    }
                </div> :
                <div>
                    {error ? <Error /> :
                        <>
                            {loading ? <Loading3 /> :
                                <div className="flex flex-col w-full md:pb-0 pb-20">
                                    {data.length > 0 && (
                                        <div className="relative w-full rounded-sm overflow-hidden">
                                            <img
                                                className="w-full h-[300px] object-cover"
                                                src={data[0]?.artwork?.["1000x1000"]}
                                                alt=""
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-tr from-black/100 via-black/40 to-transparent">
                                            </div>

                                            <div className="absolute bottom-6 sm:left-5 left-3 flex flex-col gap-5">
                                                <h1 className="xl:text-8xl lg:text-7xl md:text-6xl text-5xl sportifyExtrabold text-white md:line-clamp-1 line-clamp-2">
                                                    {data[0]?.title}
                                                </h1>
                                                <p className='sportifyMedium text-[15px]'>{data[0]?.play_count} play count</p>
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex flex-col gap-8 bg-gradient-to-b from-[#421e1a] to-[#121212] sm:p-6 p-3">
                                        <div className='flex items-center sm:gap-6 gap-3.5'>
                                            <button className='flex justify-center items-center bottom-2 right-2 h-[55px] w-[55px] bg-green-500 rounded-full'
                                                onClick={() => dispatchAudio()}><FaPlay size={20} color='black' />
                                            </button>
                                            <div className='p-[2px] rounded-lg border-3 border-gray-400'>
                                                <img className='w-[30px] h-[40px] object-cover rounded-sm' src={data[0]?.artwork?.["1000x1000"]} alt="" />
                                            </div>
                                            <button className='border hover:border-white hover:scale-[1.05] duration-200 rounded-full px-3.5 py-0.5 border-gray-500 sportifyMedium'>
                                                follow
                                            </button>
                                            <button className='flex items-center gap-[6px] group py-1 duration-200 hover:scale-[1.05]'>
                                                <span className='h-[4px] w-[4px] rounded-full bg-gray-400 group-hover:bg-white'></span>
                                                <span className='h-[4px] w-[4px] rounded-full bg-gray-400 group-hover:bg-white'></span>
                                                <span className='h-[4px] w-[4px] rounded-full bg-gray-400 group-hover:bg-white'></span>
                                            </button>
                                        </div>
                                        <div className='flex flex-col gap-5'>
                                            <div className='flex flex-col gap-0'>
                                                <h1 className='sportifyBold text-[24px]'>Recommended</h1>
                                                <p className='sportifyMedium text-sm -mt-1 text-gray-400'>Based on this song</p>
                                            </div>
                                            <table className="w-full border-collapse">
                                                <thead>
                                                    <tr className='border-b border-[#ffffff22] text-sm sportifyLight text-[#c1bbbb]'>
                                                        <th className="flex items-center gap-5 text-left sm:pl-4 py-1.5"><span className='hidden lg:flex'>#</span>Title</th>
                                                        <th className="hidden lg:table-cell text-left py-1.5">Mood</th>
                                                        <th className="hidden lg:table-cell text-left py-1.5">Date added</th>
                                                        <th className="text-center py-1.5"><Clock3 size={17} /></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {data.slice(1).map((value:any, index:number) => (
                                                        <tr key={index} className="hover:bg-[#3b3a3a79] transition group">
                                                            <td className="flex items-center sm:gap-4 gap-2 lg:pl-6 py-2 relative pr-2">
                                                                <div className="absolute left-3 top-6 w-6 hidden lg:flex justify-center">
                                                                    <span className="sportifyMedium text-[#c1bbbb] group-hover:hidden">
                                                                        {index + 1}
                                                                    </span>
                                                                    <span className="hidden group-hover:flex">
                                                                        <FaPlay size={15} color="white" />
                                                                    </span>
                                                                </div>
                                                                <img
                                                                    className="w-[40px] rounded-sm lg:ml-6 sm:ml-4"
                                                                    src={value?.artwork?.["1000x1000"]}
                                                                    alt=""
                                                                />
                                                                <div className='flex flex-col'>
                                                                    <Link href={`/playlist/${value?.id}`}>
                                                                        <span className="sm:text-[16px] text-sm sportifyMedium hover:underline line-clamp-1">
                                                                            {value.title}
                                                                        </span>
                                                                    </Link>
                                                                    <span className="sm:text-[16px] text-sm text-[#c1bbbb] sportifyMedium line-clamp-1">
                                                                        {value?.user?.name}
                                                                    </span>
                                                                </div>
                                                            </td>
                                                            <td className="hidden lg:table-cell text-left py-2 text-sm sportifyMedium text-[#c1bbbb]">{value?.mood || 'N/A'}</td>
                                                            <td className="hidden lg:table-cell py-2 text-sm sportifyMedium text-[#c1bbbb]">{formatDate(value?.updated_at)}</td>
                                                            <td className="py-2 text-sm sportifyMedium text-[#c1bbbb]">{formatTime(value?.duration)}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>

                                        </div>
                                        <div className='mt-5'>
                                            <CardCollection heading={'i am lost'} api={'https://discoveryprovider2.audius.co/v1/tracks/search?query=i am lost&app_name=MyApp'} />
                                        </div>
                                    </div>
                                </div>
                            }
                        </>
                    }
                </div>
            }
        </>
    )
}

export default SearchResultSection;
