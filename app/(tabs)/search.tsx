import { View, Text, FlatList, ActivityIndicator } from 'react-native'
import React, { use, useEffect, useState } from 'react'
import { Image } from 'expo-image';
import { images } from '@/constants/images';
import useFetch from '@/services/useFetch';
import { fetchPopularMovies } from '@/services/api';
import { useRouter } from 'expo-router';
import MovieCard from '@/components/MovieCard';
import { icons } from '@/constants/icons';
import SearchBar from '@/components/searchbar';
import { updateSearchCount } from '@/services/appwrite';

const search = () => {
   
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data: movies, 
    loading: moviesLoading, 
    error: moviesError,
    refetch: loadMovies, 
    reset
  } = useFetch(() => fetchPopularMovies({ query: searchQuery}), false);
  
  useEffect(() => {
    
    const timeoutId = setTimeout (async () => {
    if (searchQuery.trim()) {
      await loadMovies();
    } else { 
      reset()
    }}, 500);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  useEffect(() => {
    if (movies?.length > 0 && movies?.[0]) {
        updateSearchCount(searchQuery, movies[0]);
      }
  }, [movies]);

  return (
    <View className='flex-1 bg-primary'>
      <Image source={images.bg} className='flex-1 absolute w-full z-0' contentFit='cover' />

      <FlatList
          data={movies}
          renderItem ={({item}) => (
            <MovieCard 
              {...item}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          className='px-5' 
          numColumns={3}
          columnWrapperStyle={{justifyContent: 'center',
            gap: 16,
            marginVertical: 16 }}
          contentContainerStyle={{paddingBottom: 100}}
          ListHeaderComponent={  // this is the header component that allows us to add anything on top of the page
            <>
                <View 
                    className='w-full flex-row justify-center mt-20 items-center'
                >
                    <Image 
                        source={icons.logo} 
                        style={{width: 48, height: 40}}
                        contentFit='contain'
                    />
                </View>
                <View className='my-5'>
                    <SearchBar placeholder='Search Movies' value={searchQuery} onChangeText={(text:string) => setSearchQuery(text)}></SearchBar>
                </View>
                {moviesLoading && (
                    <ActivityIndicator size='large' color='#0000ff' className='my-3'/>
                )}
                {moviesError && (
                    <Text className='text-red-500 my-3'>
                        Error fetching movies: {moviesError?.message}
                    </Text>
                )}
                {!moviesLoading && !moviesError && searchQuery.trim() && movies?.length > 0 && (
                    <Text className='text-white text-xl font-bold'>
                        Results for {''}
                        <Text className='text-accent'>{searchQuery}</Text>
                    </Text>
                )}
            </>
          }
          ListEmptyComponent={ // Customize the screen if there is nothing on the page
            !moviesLoading && !moviesError ? (
              <Text className='text-center text-gray-500'>
                {searchQuery.trim() ? 'No movies found.' : 'Start searching for movies!'}
              </Text>
            ) : null
          } 

        />
    </View>
  )
}

export default search