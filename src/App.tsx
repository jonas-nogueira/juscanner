import { useState } from "react";
import LogoUrl from "./assets/juScanner.svg";
import DocumentLoader from "./components/DocumentLoader";

function App() {

  const [imageToLoad, setImageToLoad] = useState<HTMLImageElement | undefined>();

  return (
    <div className="h-full flex flex-col items-center">
      <div className="flex justify-center align-middle bg-[#6f42c1] w-full grow-0">
        <img src={LogoUrl} className="size-22"></img>
      </div>
      <div className="w-full grow">

      </div>
      <div className=" grow-0 w-full flex items-center justify-around p-4">
        <button className="p-3 flex justify-center items-center bg-[#6f42c1] text-white rounded-xl text-xl font-bold">Salvar PDF</button>
        <label htmlFor="inputImage" className="p-3 flex justify-center items-center bg-orange-500 rounded-xl text-xl font-bold">
          <span>Digitalizar</span>
          <input
            type="file"
            className="hidden"
            id="inputImage"
            accept="image/*"
            capture="environment"
            onChange={(evt) => {
              const file = evt.target.files?.[0];
              if (!file) {
                return;
              }

              const fileReader = new FileReader();
              fileReader.addEventListener("load", (e) => {
                const dataUrl = e.target?.result;
                if (!dataUrl) {
                  return;
                }
                const img = new Image();
                img.addEventListener("load", () => {
                  setImageToLoad(img);
                });
                img.src = dataUrl as string;
              });
              fileReader.readAsDataURL(file);
            }}
          />
        </label>
      </div>
      {
        imageToLoad && <DocumentLoader image={imageToLoad}></DocumentLoader>
      }
    </div >
  );
}

export default App;
