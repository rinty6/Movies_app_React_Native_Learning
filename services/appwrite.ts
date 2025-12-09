//track the search metrics of movies using Appwrite
import { Client, Databases, ID, Query} from  'react-native-appwrite';
import Constants from 'expo-constants';

// Read env from expo config (app.json extra) or fallback to process.env
const extra = (Constants as any)?.expoConfig?.extra ?? (Constants as any)?.manifest?.extra ?? {};

const DATABASE_ID = extra.EXPO_PUBLIC_APPWRITE_DATABASE_ID || process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID;
const COLLECTION_ID = extra.EXPO_PUBLIC_APPWRITE_MOVIES_COLLECTION_ID || process.env.EXPO_PUBLIC_APPWRITE_MOVIES_COLLECTION_ID;
const PROJECT_ID = extra.EXPO_PUBLIC_APPWRITE_PROJECT_ID || process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID;

if (!DATABASE_ID || !COLLECTION_ID || !PROJECT_ID) {
  console.warn('Missing Appwrite environment variables:', { DATABASE_ID, COLLECTION_ID, PROJECT_ID });
}

const client = new Client().setEndpoint('https://syd.cloud.appwrite.io/v1').setProject(PROJECT_ID || '');

const databases = new Databases(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
    // Validate required IDs
    if (!DATABASE_ID || !COLLECTION_ID) {
        console.error('Cannot update search count: Missing DATABASE_ID or COLLECTION_ID', { DATABASE_ID, COLLECTION_ID });
        return;
    }

    try {
        const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
        Query.equal('searchTerm', query)
    ])
    if (result.documents.length > 0) {
        const existingMovie = result.documents[0];
        await databases.updateDocument(DATABASE_ID, COLLECTION_ID, existingMovie.$id, {
            count: existingMovie.count + 1,
    }) } else {
        await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
            searchTerm: query,
            // store TMDB id as string because Appwrite column `movie_id` is type string
            movie_id: String(movie.id),
            count: 1,
            poster_url: 'https://image.tmdb.org/t/p/w500' + movie.poster_path,
            title: movie.title
    })
    }
    // check if a record of that search already exists
    // if a document is found increment the searchCount field
    // if no docuent is found create a new document with searchCount = 1
} catch (error) {
    console.error('Error updating search count:', error);
}
}

export const gettrendingSearches = async () => {
   try {
    // Validate IDs before querying
    if (!DATABASE_ID || !COLLECTION_ID) {
        console.error('Cannot fetch trending searches: Missing DATABASE_ID or COLLECTION_ID');
        return [];
    }

    const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
        Query.orderDesc('count'),
        Query.limit(5)
    ]);
    
    // Transform documents to match TrendingMovie type
    const trendingMovies = result.documents.map((doc: any) => ({
        movie_id: doc.movie_id, // Use actual TMDB movie_id
        title: doc.title,
        poster_url: doc.poster_url,
        count: doc.count,
        searchTerm: doc.searchTerm
    }));
    
    console.log('Fetched trending searches:', trendingMovies);
    return trendingMovies as TrendingMovie[];
    } catch (error) {
    console.error('Error fetching trending searches:', error);
    return [];
}
}

