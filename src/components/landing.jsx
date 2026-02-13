import { useState } from "react";
import eyebrowMeme from "../assets/eyebrow.jpg";

function Landing() {
  const [pressCount, setPressCount] = useState(0);
  const [mainText, setMainText] = useState("HI BABY <3 HOW YOU DOING?");
  const [buttonTexts, setButtonTexts] = useState(["GOOD!💖", "FINE"]);
  const [position, setPosition] = useState({ top: "50%", left: "50%" });
  const [hasMoved, setHasMoved] = useState(false);
  const [showMeme, setShowMeme] = useState(false);
  const [headerText, setHeaderText] = useState("VALENTINES DAY BOOKING NOW OPEN! 1/1 SLOTS LEFT! BOOK NOW!");
  const [showButtons, setShowButtons] = useState(true);

  const moveButton = () => {
    const randomTop = Math.floor(Math.random() * 80) + 10;
    const randomLeft = Math.floor(Math.random() * 80) + 10;

    setPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
    setHasMoved(true);
    setShowMeme(true);

    // 3. Hide it after 1 second
    setTimeout(() => {
      setShowMeme(false);
    }, 2000);
  };

  const updateText = (input) => {
    if (pressCount === 0) {
      if (input === "GOOD!💖") {
        setMainText("I'M GLAD TO HEAR THAT LOVEE!");
        setButtonTexts(["AWWWW", "THANKYOU"]);
        setPressCount(1);
      } else if (input === "FINE") {
        setMainText("OH NOOO! WHAT'S WRONG JANU? :(");
        setButtonTexts(["NOTHING", "NAZLA"]);
        setPressCount(1);
      }
    } else if (pressCount === 1) {
      if (input === "AWWWW") {
        setMainText("I LOVE YOU SO MUCH JANU! 💖");
        setButtonTexts(["ILYM💖", "ILYM💖"]);
        setPressCount(2);
      } else if (input === "THANKYOU") {
        setMainText("YOU'RE WELCOME LOVEE! I LOVE YOUU 💖");
        setButtonTexts(["ILYM💖", "ILYM💖"]);
        setPressCount(2);
      } else if (input === "NOTHING") {
        setMainText("NWS JANU I LOVE YOU SO MUCH YOULL FEEL GREAT ABHI!");
        setButtonTexts(["MWAH", "MWAH"]);
        setPressCount(2);
      } else if (input === "NAZLA") {
        setMainText("NWS JANU I LOVE YOU SO MUCH YOULL FEEL GREAT ABHI!");
        setButtonTexts(["MWAH", "MWAH"]);
        setPressCount(2);
      }
    } else if (pressCount === 2) {
      setMainText("SO YOU WANT TO BE MY VALENTINE HUH?");
      setButtonTexts(["YESS!", "YESS!"]);
      setPressCount(3);
    } else if (pressCount === 3) {
      alert(
        "ONLY 1 OF 1 SLOTS LEFT HURRY UP! 100% DISCOUNT FOR THE NEXT INFINITE MINUTES ONLY FOR YOU VALUED CUSTOMER! BOOK NOW!",
      );
      setMainText("IM JUST KIDDING QUEEN 🙇");
      setButtonTexts(["HADDIYA TORR DUGI", "YOU BETTER"]);
      setPressCount(4);
    } else if (pressCount === 4) {
      setMainText("OFC JANU YOURE THE BOSS 🙇🙇");
      setButtonTexts(["I KNOW", "GOOD"]);
      setPressCount(5);
    } else if (pressCount === 5) {
      setMainText(
        "SO, MY DEAREST BAKHTI, MY BELOVED PRINCESS, WILL YOU BE MY VALENTINE? 💖",
      );
      setButtonTexts(["YESS!", "NO"]);
      setPressCount(6);
    } else if (pressCount === 6) {
      if (input === "NO") {
        moveButton();
      } else if (input === "YESS!") {
        setMainText(
          "THANKYOUUU!! THAT WAS DEFINITELY NOT FORCED LIKE...AT ALL... I LOVE YOU SO MUCH JANU! 💖",
        );
        setButtonTexts(["ILYM💖", "ILYM💖"]);
        setHasMoved(false);
        setPressCount(7);
      }
    } else if (pressCount === 7) {
      setMainText(
        "YOURE THE LOVELIEST GIRL IVE EVER SEEN. THANKYOU SO MUCH BAKHTI FOR BEING IN MY LIFE AND MAKING ME THE HAPPIEST GUY IN THE WORLD! THANKYOU SO MUCH FOR BEING MY VALENTINE! I LOVE YOU WITH ALL MY HEART💖",
      );
      setButtonTexts(["ILYM💖", "DRAMAYBAZ"]);
      setPressCount(8);
    } else if (pressCount === 8) {
      setMainText(
        "BOOKING NOW CLOSED! CONGRATULATIONS ON BEING THE LUCKY WINNER OF THE 1/1 VALENTINE SLOT!",
      );
      setShowButtons(false);
      setHeaderText("VALENTINES DAY BOOKING NOW CLOSED! CONGRATS TO THE WINNER! SEE YOU NEXT YEAR! (THERE WILL ALWAYS BE ONE WINNER FOR ME <3)");
      setPressCount(9);
    }
  };
  return (
    <>
      <header className="bg-rose-200 text-rose-400 p-1">
        <marquee className="bg-rose-200 font-bold">
         {headerText}
        </marquee>
      </header>
      <div className="bg-rose-50 flex flex-col h-screen w-full items-center justify-center p-4">
        {showMeme && (
          <div className="fixed inset-0 z-100 flex items-center justify-center pointer-events-none">
            <img
              src={eyebrowMeme}
              alt="Reaction"
              className="w-64 h-64 md:w-96 md:h-96 animate-ping [animation-duration:2s]"
            />
          </div>
        )}
        <div className="w-full max-w-md rounded-lg p-8  md:max-w-2xl">
          <h1 className="text-center text-2xl font-bold text-rose-600 md:text-4xl lg:text-5xl">
            {mainText}
          </h1>
          {pressCount === 9 && (<p className="text-center mt-4 text-xs md:text-lg text-rose-400 font-bold">BAKHTI DA DEEWANA PVT Ltd. @2026</p>)}
        </div>
        {showButtons && (<div className="w-full flex items-center justify-around max-w-md rounded-lg p-8  md:max-w-2xl">
          <button
            className="bg-rose-500 text-white rounded-xl w-28 p-2 md:w-36 border-2 border-rose-200 font-bold text-sm md:text-xl"
            onClick={() => updateText(buttonTexts[0])}
          >
            {buttonTexts[0]}
          </button>
          <button
            style={
              hasMoved
                ? {
                    position: "absolute",
                    top: position.top,
                    left: position.left,
                  }
                : {}
            }
            className={`bg-rose-500 text-white rounded-xl w-28 p-2 md:w-36 border-2 border-rose-200 font-bold text-sm md:text-xl transition-all duration-200 ease-in-out ${hasMoved ? "z-50 shadow-2xl" : ""}`}
            onClick={() => updateText(buttonTexts[1])}
          >
            {buttonTexts[1]}
          </button>
        </div>)}
      </div>
    </>
  );
}

export default Landing;
