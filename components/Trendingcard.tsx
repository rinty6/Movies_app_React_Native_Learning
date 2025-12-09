import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { Image } from 'expo-image'
import MaskedView from '@react-native-masked-view/masked-view';
import { images } from '@/constants/images';


const Trendingcard = ({movie: {movie_id, title, poster_url, searchTerm}, index}: TrendingCardProps) => {
  // Fallback: if movie_id is undefined, use searchTerm as a last resort
  const validMovieId = movie_id ? movie_id.toString() : searchTerm;
  
  return (
    <Link href={{ pathname: "/movie/[id]", params: { id: validMovieId } }} asChild>
        <TouchableOpacity className='w-32 relative pl-5'>
            <Image 
                source={{
                    uri: poster_url 
                }}
                style={{width: 128, height: 192}}
                contentFit='cover'
                className='rounded-lg'
            />
        </TouchableOpacity>
    </Link>
  )
}

export default Trendingcard