import BuildList  from "../components/BuildList";
import "../styles/Home.css";

export default function Home()
{
    return (
        <div className="home-container">
            <h1 className="home-title">Minecraft Build Showcase</h1>
            <p className="home-subtitle">Check out amazing builds from the community!</p>
            <BuildList />
        </div>
    );
}
