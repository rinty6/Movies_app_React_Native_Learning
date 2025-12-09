import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { Image } from 'expo-image';
import { icons } from '@/constants/icons';

const MovieCard = ({id, poster_path, title, vote_average, release_date}: Movie) => {
    return (
    <Link
        href={{ pathname: "/movie/[id]", params: { id: id.toString() } }}
        asChild
    >
        <TouchableOpacity className='w-[30%]'>
            <View className='w-full h-52'>
                <Image 
                    source={{
                        uri: poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : 'https://via.placeholder.com/500x750/1a1a1a/ffffff?text=No+Image'
                    }}
                    style={{width: '100%', height: '100%'}}
                    contentFit='cover'
                />
            </View>
            <Text className='text-sm font-bold text-white mt-2' numberOfLines={1} >
                {title}
            </Text>
            
            <View className='flex-row items-center justify-start gap-x-1'> 
                <Image 
                    source={icons.star} 
                    style={{width: 16, height: 16}}
                    contentFit='contain'
                />
                <Text className='text-xs text-white font-bold uppercase'>
                    {Math.round(vote_average) / 2}
                </Text>
            </View>
        </TouchableOpacity>
    </Link>
  )
}

export default MovieCard