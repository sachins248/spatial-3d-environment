import { getMovies } from "@/lib/db";
import SpatialMatrix from "@/components/Scene3D/SpatialMatrix";
// Styles not strictly needed for the 3D container but kept for Search
import styles from "./page.module.css";

const MOCK_MOVIES = [
    { title: "Cyberdyne Legacy", image: "/images/hero.png" },
    { title: "Neon Horizon", image: "/images/hero.png" },
    { title: "Artificial Soul", image: "/images/hero.png" },
    { title: "The Circuit", image: "/images/hero.png" },
    { title: "Data Storm", image: "/images/hero.png" },
    { title: "Protocol 7", image: "/images/hero.png" },
    { title: "Binary Sunset", image: "/images/hero.png" },
    { title: "Void Walker", image: "/images/hero.png" },
];

export default async function Home() {
    const { data: movies } = await getMovies({ limit: 150 });

    // For the Semantic 3D Demo, we mostly want the 3D environment.
    // We can keep the UI search bar on top.

    return (
        <main style={{ width: '100vw', height: '100vh', background: 'black' }}>
            <SpatialMatrix initialMovies={movies} />
        </main>
    );
}
