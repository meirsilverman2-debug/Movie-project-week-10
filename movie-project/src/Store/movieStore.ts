import {create} from "zustand";
import type{ Movie } from "../Types/movie";

interface MovieStore {
    movies: Movie[];
    setMovies: (movies: Movie[]) => void;
    addMoviee: (movie: Movie) => void;
};

export const useMovieStore = create<MovieStore>((set) => ({
    movies: [],
    setMovies: (movies) => set({movies}),
    addMoviee: (movie) => set((state) => ({movies: [...state.movies, movie]})),
}));