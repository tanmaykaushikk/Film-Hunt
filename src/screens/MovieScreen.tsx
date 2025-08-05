// import {
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
//     Image,
//     Dimensions,
//     Alert,
//   } from "react-native";
//   import React, { useEffect, useState } from "react";
//   import { useNavigation, useRoute } from "@react-navigation/native";
//   import { StatusBar } from 'react-native';
//   import LinearGradient from 'react-native-linear-gradient';

//   //new imports
//   import MovieList from "../components/MovieList";
//   import { getMoviesByGenre } from "../utils/Api"; 
  
//   const { width, height } = Dimensions.get("window");
  
//   const MovieScreen = () => {
//     const {
//       params: { movie },
//     } = useRoute<any>();

//     const [relatedMovies, setRelatedMovies] = useState([]);
//    const navigation = useNavigation();
//      const [accessDenied, setAccessDenied] = useState(false);

//      useEffect(() => {
//     if (movie.isPremium && !isAdmin && !isPremiumSubscribed) {
//       Alert.alert(
//         "Premium Movie",
//         "This movie is available for premium users only.",
//         [
//           { text: "Go Back", onPress: () => navigation.goBack() },
//           { text: "Upgrade", onPress: () => navigation.navigate("Premium") },
//         ]
//       );
//     }
//   }, [movie]);


//    useEffect(() => {
//     // Fetch movies with the same genre, but exclude the current movie
//     async function fetchRelated() {
//       try {
//         const movies = await getMoviesByGenre(movie.genre);
//         setRelatedMovies(movies.filter((m: any) => m.id !== movie.id));
//       } catch (err) {
//         setRelatedMovies([]);
//       }
//     }
//       if (!accessDenied) {
//       fetchRelated();
//     }
//   }, [movie, accessDenied]);

//    const handleMovieClick = (item: any) => {
//     if (item.isPremium && !isAdmin && !isPremiumSubscribed) {
//       Alert.alert(
//         "Premium Movie",
//         "This movie is available for premium users only.",
//         [
//           { text: "Cancel" },
//           { text: "Upgrade", onPress: () => navigation.navigate("Premium") },
//         ]
//       );
//     } else {
//       navigation.push("Movie", { movie: item });
//     }
//   };

//     if (accessDenied) {
//     return null;
//   }

//   const isAdmin = false;
//   const isPremiumSubscribed = false;
//   const isGuest = false;
  
//     return (
//       <View style={{ backgroundColor: "black", flex: 1 }}>
//         <StatusBar testID="status-bar"/>
//         <ScrollView
//           style={styles.container}
//           contentContainerStyle={{ paddingBottom: 20 }}
//         >
//           <View>
//             <View>
//               <Image
//                 source={{ uri: movie.poster_url }}
//                 style={styles.bgImage}
//                 resizeMode="cover"
//                 testID="movie-poster-image" 
//               />
//               <LinearGradient
//                 colors={["transparent", "rgba(96, 92, 92, 0.55)", "rgb(0, 0, 0)"]}
//                 style={styles.gradient}
//                 start={{ x: 0.5, y: 0 }}
//                 end={{ x: 0.5, y: 1 }}
//                 testID="gradient-overlay"
//               />
//             </View>
//           </View>
  
//           <View style={styles.detailsContainer}>
//             <Text style={styles.title}>{movie.title}</Text>
//             <Text style={styles.titleDes}>
//               Released - {movie.release_year} - {movie.duration} m
//             </Text>
//             <Text style={styles.titleDes}>
//               {movie.genre} - Directed by {movie.director}
//             </Text>
//             <Text style={styles.titleDes}>⭐ {movie.rating} / 10</Text>
//           </View>
  
//           <View style={styles.movieDescriptionContainer}>
//             <Text style={styles.movieDes}>{movie.description}</Text>
//           </View>
//            {relatedMovies.length > 0 && (
//           <View style={{ marginTop: 30 }}>
//             <MovieList
//               title={`More in ${movie.genre}`}
//               data={relatedMovies}
//               handleClick={handleMovieClick}
//               isAdmin={isAdmin}
//               isPremiumSubscribed={isPremiumSubscribed}
//               isGuest={isGuest}
//             />
//           </View>
//         )}
//         </ScrollView>
//       </View>
//     );
//   };
  
//   export default MovieScreen;
  
//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//     },
//     bgImage: {
//       width: width,
//       height: height * 0.55,
//     },
//     gradient: {
//       width: width,
//       height: height * 0.55,
//       position: "absolute",
//     },
//     detailsContainer: {
//       paddingHorizontal: 16,
//       marginTop: -50,
//       justifyContent: "center",
//       alignItems: "center",
//     },
//     title: {
//       color: "white",
//       fontSize: 40,
//       fontWeight: "bold",
//       marginTop: 20,
//       textAlign: "center",
//     },
//     titleDes: {
//       color: "silver",
//       fontSize: 14,
//       marginTop: 5,
//       textAlign: "center",
//     },
//     movieDescriptionContainer: {
//       paddingHorizontal: 16,
//       marginTop: 20,
//     },
//     movieDes: {
//       color: "grey",
//       fontSize: 16,
//       lineHeight: 25,
//       textAlign: "justify",
//     },
//   });
  


import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MovieList from '../components/MovieList';
import { getMoviesByGenre, getMoviesById } from '../utils/Api';
import Toast from 'react-native-toast-message';

const { width, height } = Dimensions.get('window');

const MovieScreen = () => {
  const {
    params: { movie },
  } = useRoute<any>();
  const [relatedMovies, setRelatedMovies] = useState([]);
  const navigation = useNavigation();
  const [accessDenied, setAccessDenied] = useState(false);
  const isAdmin = false;
  const isPremiumSubscribed = false;
  const isGuest = false;

  useEffect(() => {
    if (movie.isPremium && !isAdmin && !isPremiumSubscribed) {
      setAccessDenied(true);
      Alert.alert(
        'Premium Movie',
        'This movie is available for premium users only.',
        [
          { text: 'Go Back', onPress: () => navigation.goBack() },
          { text: 'Upgrade', onPress: () => navigation.navigate('Premium') },
        ]
      );
    } else {
      setAccessDenied(false);
    }
  }, [movie, isAdmin, isPremiumSubscribed, navigation]);

  useEffect(() => {
    async function fetchRelated() {
      try {
        const movies = await getMoviesByGenre(movie.genre);
        const filteredMovies = movies.filter((m: any) => m.id !== movie.id);
        console.log('Related Movies:', filteredMovies); // Debug log
        setRelatedMovies(filteredMovies);
      } catch (err) {
        console.error('Error fetching related movies:', err);
        setRelatedMovies([]);
      }
    }
    if (!accessDenied) {
      fetchRelated();
    }
  }, [movie, accessDenied]);

  // const handleMovieClick = (item: any) => {
  //   if (item.isPremium && !isAdmin && !isPremiumSubscribed) {
  //     Alert.alert(
  //       'Premium Movie',
  //       'This movie is available for premium users only.',
  //       [
  //         { text: 'Cancel' },
  //         { text: 'Upgrade', onPress: () => navigation.navigate('Premium') },
  //       ]
  //     );
  //   } else if (!accessDenied) {
  //     navigation.push('Movie', { movie: item });
  //   }
  // };

  const handleMovieClick = async (item: Movie) => {
      try {
        if (item.premium && !isPremiumSubscribed && !isAdmin) {
          Toast.show({
            type: 'info',
            text1: 'Premium Content',
            text2: 'Subscribe to watch this movie.',
            onPress: () => navigation.navigate("Premium"),
            autoHide: false,
          });
          return;
        }
  
        const movie = await getMoviesById(item.id);
        if (movie) {
          navigation.navigate("Movie", { movie });
        } else {
          // Alert.alert("Failed to fetch movie");
          Toast.show({
            type: 'info',
            text1: 'Movie Not Found',
            text2: 'Sorry, we could not find this movie.',
          });
        }
      } catch (error) {
        // Alert.alert("Something went wrong in fetching movie");
        Toast.show({
          type: 'error',
          text1: 'Oops!',
          text2: 'Something went wrong while fetching movie details.',
        });
      }
    };

  if (accessDenied) {
    return null;
  }

  return (
    <View style={{ backgroundColor: 'black', flex: 1 }}>
      <StatusBar testID="status-bar" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <View>
          <Image
            source={{ uri: movie.poster_url }}
            style={styles.bgImage}
            resizeMode="cover"
            testID="movie-poster-image"
          />
          <LinearGradient
            colors={['transparent', 'rgba(96, 92, 92, 0.55)', 'rgb(0, 0, 0)']}
            style={styles.gradient}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            testID="gradient-overlay"
          />
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{movie.title}</Text>
          <Text style={styles.titleDes}>
            Released - {movie.release_year} - {movie.duration} m
          </Text>
          <Text style={styles.titleDes}>
            {movie.genre} - Directed by {movie.director}
          </Text>
          <Text style={styles.titleDes}>⭐ {movie.rating} / 10</Text>
        </View>
        <View style={styles.movieDescriptionContainer}>
          <Text style={styles.movieDes}>{movie.description}</Text>
        </View>
        {relatedMovies.length > 0 && (
          <View style={{ marginTop: 30 }}>
            <MovieList
              title={`More in ${movie.genre}`}
              data={relatedMovies}
              handleClick={handleMovieClick}
              isAdmin={isAdmin}
              isPremiumSubscribed={isPremiumSubscribed}
              isGuest={isGuest}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default MovieScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgImage: {
    width: width,
    height: height * 0.55,
  },
  gradient: {
    width: width,
    height: height * 0.55,
    position: 'absolute',
  },
  detailsContainer: {
    paddingHorizontal: 16,
    marginTop: -50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },
  titleDes: {
    color: 'silver',
    fontSize: 14,
    marginTop: 5,
    textAlign: 'center',
  },
  movieDescriptionContainer: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  movieDes: {
    color: 'grey',
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'justify',
  },
});