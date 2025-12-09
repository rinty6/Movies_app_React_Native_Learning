import { Text, View, Image, ActivityIndicator, FlatList } from "react-native";
import { Link, useRouter  } from "expo-router";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/searchbar";
import { use } from "react";
import useFetch from "@/services/useFetch";
import { fetchPopularMovies} from "@/services/api";
import MovieCard from "@/components/MovieCard";
import { gettrendingSearches } from "@/services/appwrite";
import Trendingcard from "@/components/Trendingcard";

export default function Index() {
  const router = useRouter();

  const {
    data: trendingSearches, 
    loading: trendingLoading, 
    error: trendingError
  } = useFetch(gettrendingSearches)
  
  const {
    data: movies, 
    loading: moviesLoading, 
    error: moviesError} = useFetch(() => fetchPopularMovies({ query: ''}));

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'flex-start',
          gap: 20,
          paddingRight: 5,
          marginBottom: 10,
        }}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
        ListHeaderComponent={() => (
          <>
            <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

            {(moviesLoading || trendingLoading) && (
              <ActivityIndicator size="large" color="#0000ff" className="mt-10 self-center" />
            )}

            {(moviesError || trendingError) && (
              <Text className="text-white mt-4">Error fetching movies: {moviesError?.message || trendingError?.message}</Text>
            )}

            <View className="mt-5">
              <SearchBar onPress={() => router.push('/search')} placeholder="Search for a movie" />
            </View>

            {trendingSearches && trendingSearches.length > 0 ? (
              <View className="mt-6 mb-2">
                <Text className="text-lg font-bold text-white mb-3">Trending Movies</Text>
                <FlatList
                  data={trendingSearches}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item, idx) => `${item.movie_id}-${idx}`}
                  scrollEnabled={false}
                  renderItem={({ item, index }) => (
                    <Trendingcard movie={item} index={index}/>
                  )}
                />
              </View>
            ) : trendingLoading ? (
              <ActivityIndicator size="small" color="#AB8BFF" className="mt-6" />
            ) : null}

            <Text className="text-lg text-white font-bold mt-6 mb-3">Latest Movies</Text>
          </>
        )}
        renderItem={({ item }) => <MovieCard {...item} />}
        ListEmptyComponent={() => (
          !moviesLoading && (
            <Text className="text-white mt-6">No movies found.</Text>
          )
        )}
      />
    </View>
  );
}
