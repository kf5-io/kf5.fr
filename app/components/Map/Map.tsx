import Nord from "./Nord";
import Highlight from "../Highlight/Highlight";
import Picture from "../Picture/Picture";

const Map = () => {
  return (
    <div className="flex flex-col w-full -mt-12 relative overflow-hidden md:overflow-visible">
      <Nord />

      <div className="absolute top-60 -left-45 hidden lg:block">
        <Picture
          src="/projects/pdm-fiche.jpg"
          description="À Los Santos, au moins, il fait beau."
          invert
        />
      </div>

      <div className="w-[80%] lg:w-[57%] ml-8 lg:ml-0 -mt-16 md:-mt-32 lg:-mt-64 flex flex-col items-start justify-start gap-6 relative">
        <h2 className="text-4xl lg:text-5xl font-semibold"><Highlight>Salut biloute !</Highlight></h2>
        <p className="opacity-80 text-md lg:text-lg">
          Je suis à Lille, dans le Nord : la Grand-Place, la braderie en septembre, et la Belgique juste à côté pour les frites.<br />
          <br />
          Et quand je ne suis pas à Lille, c’est que je suis à Los Santos, en train de régler un truc sur un site GTA RP. Pour me croiser en direct, c’est sur <a className="link" href="https://twitch.tv/imkf5" target="_blank" rel="noopener noreferrer">Twitch</a>.
        </p>
      </div>
    </div>
  );
};

export default Map;
