import { View, Text, ScrollView, ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
import { useLocalSearchParams } from 'expo-router'
import { Image } from 'expo-image'
import useFetch from '@/services/useFetch';
import { fetchMovieDetails } from '@/services/api';
import { icons } from '@/constants/icons';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { router } from 'expo-router';

interface MovieInfoProps {
  label?: string;
  value?: string | number | null;
} 

const MovieInfo = ({label, value}: MovieInfoProps) => (
  <View className='flex-col items-start justify-center mt-5'>
    <Text className='text-light-200 font-normal text-sm'>
      {label}
    </Text>
    <Text className='text-light-100 font-bold text-sm mt-2'>
      {value || 'N/A'}
    </Text> 
  </View>
)


const MovieDetails = () => {
  
  const {id} = useLocalSearchParams();
  
  useEffect(() => {
    console.log('Movie ID from params:', id);
  }, [id]);
 
  const {data: movie, error, loading} = useFetch(() => fetchMovieDetails(id as string));
  
  useEffect(() => {
    if (error) {
      console.log('Error fetching movie details:', error);
    }
    if (movie) {
      console.log('Movie data received:', movie);
    }
  }, [movie, error]);
 
  if (loading) {
    return (
      <View className='bg-primary flex-1 justify-center items-center'>
        <ActivityIndicator size='large' color='#AB8BFF' />
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View className='bg-primary flex-1 justify-center items-center'>
        <Text className='text-white text-lg'>Failed to load movie details</Text>
        <Text className='text-red-500 text-sm mt-2'>{error?.toString()}</Text>
      </View>
    );
  }

  return (
    <View className='bg-primary flex-1'>
      <ScrollView contentContainerStyle={{paddingBottom: 100}}>
        <View>
          <Image 
            source={{uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`}}
            style={{width: '100%', height: 384}}
            contentFit='cover'
          />
          <Text className='text-white text-2xl font-bold px-5 mt-4'>
            {movie.title}
          </Text>
          <View className='flex-row items-center gap-x-1 mt-2 px-5'>
            <Text className='text-light-200 text-sm'>
              {movie?.release_date?.split('-')[0]}
            </Text>
            <Text className='text-light-200 text-sm'>
              • {movie?.runtime} mins
            </Text>
          </View>
          <View className='flex-row items-center bg-dark-100 px-3 py-2 rounded-md gap-x-1 mt-2 mx-5'>
            <Image 
                source={icons.star}
                contentFit='contain'
                style={{width: 16, height: 16}}
            />
            <Text className='text-white font-bold text-sm'>
              {Math.round(movie?.vote_average?? 0) / 2} / 5
            </Text>
            <Text className='text-light-200 text-sm'>
              ({movie?.vote_count} votes)
            </Text>
          </View>
          <View className='px-5'>
            <MovieInfo 
              label='Overview' 
              value={movie?.overview}
            />

            <MovieInfo 
              label='Geners' 
              value={movie?.genres?.map((genre) => genre.name).join(', ')}
            />
            <View className='flex flex-row justify-between w-1/2'>
              <MovieInfo 
                label="Budget"
                value={`$${movie?.budget?.toLocaleString()}`}
              />
              <MovieInfo 
                label="Revenue"
                value={`$${movie?.revenue?.toLocaleString()}`} />
            </View>
            <MovieInfo 
              label='Production Comapnies'
              value={movie?.production_companies?.map((company) => company.name).join(', ') || 'N/A'}
            />
          </View>
        </View>
      </ScrollView>
      <View className='absolute bottom-0 left-0 right-0 px-5 py-3 bg-primary'>
        <TouchableOpacity className='bg-accent rounded-lg py-3 flex flex-row items-center justify-center' onPress={() => router.back()}>
          <Image 
            source={icons.arrow}
            contentFit='contain'
            tintColor="#fff"
            style={{width: 20, height: 20, transform: [{rotate: '180deg'}], marginRight: 8}}
          />
          <Text className='text-white font-semibold text-base'>Go back</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default MovieDetails