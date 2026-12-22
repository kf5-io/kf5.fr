import Picture from "../Picture/Picture";
import Image from "next/image";
import { Button } from "../Button/Button";
import GitHubIcon from "../Icons/GitHub";

const AirCam = () => {
  return (
    <div className="w-full flex flex-col lg:flex-row mt-24 gap-12 px-6 lg:px-0 items-center">
      <div className="lg:ml-[-120px] w-full lg:w-auto flex justify-center">
        <Picture
          src="/projects/photo-aircam.jpg"
          description="AirCam, du téléphone au PC. Toute ressemblance avec un super-héros est fortuite."
          invert
          width={30}
          rotate={-3}
        />
      </div>

      <div className="w-full lg:w-[50%] flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Image src="/icon-aircam.png" alt="" width={32} height={32} />
          <p className="font-semibold text-xl tracking-tight">AirCam</p>
        </div>
        <h2 className="text-4xl lg:text-5xl font-light tracking-tight">Ta meilleure webcam est dans ta poche</h2>
        <p className="text-lg text-[#6D4AFF] dark:text-[#A894FF] font-semibold">Gratuit et open source</p>
        <p>
          AirCam transforme un iPhone en webcam pour Windows, en Wi-Fi ou en USB. Ça marche dans Discord, OBS, Zoom ou Teams, jusqu’en 4K, avec des réglages d’image et des calques.
        </p>
        <Button color="#6D4AFF" leading={<GitHubIcon className="w-6 h-6" />} href="https://github.com/kf5-io/AirCam" target="_blank">Voir AirCam sur GitHub</Button>
      </div>
    </div>
  );
};

export default AirCam;
