import InlineQuiz from '@/components/inlineQuiz';

export default function Page() {
  return (
    <main className="p-10 leading-loose">
      <h1 className="text-2xl font-bold mb-6">穴埋めクイズ</h1>

      <ol className="text-lg list-decimal list-inside">
        <li className="mb-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="lendab kiiresti."
            correctAnswers={["aeg"]}
            placeholder="Time"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Time flies quickly.
          </p>
        </li>

        <li className="mt-8">
          Olen kuulnud küll,
          <InlineQuiz
            sentenceBefore="Olen kuulnud küll,"
            sentenceAfter="ei tule meelde."
            correctAnswers={["aga"]}
            placeholder="but"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            I have heard it, but I can't remember.
          </p>
        </li>

        <li className="mt-8">
          Minul on koer,
          <InlineQuiz
            sentenceBefore="Minul on koer,"
            sentenceAfter="?"
            correctAnswers={["aga sinul"]}
            placeholder="but you"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            I have a dog, but what about you?
          </p>
        </li>

        <li className="mt-8">
          Olete oodatud kuulama. –
          <InlineQuiz
            sentenceBefore="Olete oodatud kuulama. –"
            sentenceAfter="kutsumast!"
            correctAnswers={["Aitäh"]}
            placeholder="Thank you"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            You are invited to listen. – Thank you for the invitation!
          </p>
        </li>

        <li className="mt-8">
          Eestlased
          <InlineQuiz
            sentenceBefore="Eestlased"
            sentenceAfter="privaatsust."
            correctAnswers={["armastavad"]}
            placeholder="love"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Estonians love privacy.
          </p>
        </li>

        <li className="mt-8">
          Hotell
          <InlineQuiz
            sentenceBefore="Hotell"
            sentenceAfter="veinikeldriga samas majas."
            correctAnswers={["asub"]}
            placeholder="is located"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            The hotel is located in the same building as the wine cellar.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="on maailmas unikaalne riik."
            correctAnswers={["Eesti"]}
            placeholder="Estonia"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Estonia is a unique country in the world.
          </p>
        </li>

        <li className="mt-8">
          Temaga
          <InlineQuiz
            sentenceBefore="Temaga"
            sentenceAfter="saa vaielda."
            correctAnswers={["ei"]}
            placeholder="not"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            You cannot argue with him/her.
          </p>
        </li>

        <li className="mt-8">
          Kotkas
          <InlineQuiz
            sentenceBefore="Kotkas"
            sentenceAfter="väga vanaks."
            correctAnswers={["elab"]}
            placeholder="lives"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            The eagle lives to be very old.
          </p>
        </li>

        <li className="mt-8">
          Ma teen vähemalt kord päevas
          <InlineQuiz
            sentenceBefore="Ma teen vähemalt kord päevas"
            sentenceAfter="säärelihastele."
            correctAnswers={["harjutusi"]}
            placeholder="exercises"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            I do exercises for my calf muscles at least once a day.
          </p>
        </li>

        <li className="mt-8">
          Emal on poja edusammude üle
          <InlineQuiz
            sentenceBefore="Emal on poja edusammude üle"
            sentenceAfter="meel."
            correctAnswers={["hea"]}
            placeholder="good"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            The mother is happy about her son's progress.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="!"
            correctAnswers={["head aega"]}
            placeholder="good bye"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Good bye!
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="!"
            correctAnswers={["head päeva"]}
            placeholder="good day"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Good day!
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="!"
            correctAnswers={["head õhtut"]}
            placeholder="good evening"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Good evening!
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="!"
            correctAnswers={["head ööd"]}
            placeholder="good night"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Good night!
          </p>
        </li>

        <li className="mt-8">
          Ärkasin kell viis
          <InlineQuiz
            sentenceBefore="Ärkasin kell viis"
            sentenceAfter="."
            correctAnswers={["hommikul"]}
            placeholder="in the morning"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            I woke up at five in the morning.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="!"
            correctAnswers={["homseni"]}
            placeholder="see you tomorrow"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            See you tomorrow!
          </p>
        </li>

        <li className="mt-8">
          Kõik lõppes õnneks
          <InlineQuiz
            sentenceBefore="Kõik lõppes õnneks"
            sentenceAfter="."
            correctAnswers={["hästi"]}
            placeholder="well"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Fortunately, everything ended well.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="metsad on seenerikkad."
            correctAnswers={["Ida-Eesti"]}
            placeholder="Eastern Estonia"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            The forests of Eastern Estonia are rich in mushrooms.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="peres on omad kombed."
            correctAnswers={["Igas"]}
            placeholder="Every"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Every family has its own customs.
          </p>
        </li>

        <li className="mt-8">
          Ta on tark ja
          <InlineQuiz
            sentenceBefore="Ta on tark ja"
            sentenceAfter="naine."
            correctAnswers={["ilus"]}
            placeholder="beautiful"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            She is a smart and beautiful woman.
          </p>
        </li>

        <li className="mt-8">
          Söödi
          <InlineQuiz
            sentenceBefore="Söödi"
            sentenceAfter="joodi tublisti."
            correctAnswers={["ja"]}
            placeholder="and"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            They ate and drank heartily.
          </p>
        </li>

        <li className="mt-8">
          Kas tuled? –
          <InlineQuiz
            sentenceBefore="Kas tuled? –"
            sentenceAfter=", kindlasti."
            correctAnswers={["Jah", "jaa"]}
            placeholder="yes"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Are you coming? – Yes, definitely.
          </p>
        </li>

        <li className="mt-8">
          Andres tukub toolil,
          <InlineQuiz
            sentenceBefore="Andres tukub toolil,"
            sentenceAfter="üle põlve."
            correctAnswers={["jalg"]}
            placeholder="leg"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Andres is dozing in the chair, leg over knee.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="on maapinna nõos asuv veekogu."
            correctAnswers={["Järv"]}
            placeholder="Lake"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            A lake is a body of water located in a depression of the earth's surface.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore="Kui tahate, võite ka"
            sentenceAfter="tulla."
            correctAnswers={["ka"]}
            placeholder="also"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            If you want, you can also come.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore="Õpilased uurisid tunnis Euroopa"
            sentenceAfter="."
            correctAnswers={["kaarti"]}
            placeholder="map"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            The students studied the map of Europe in class.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="unenäod on sulle tähtsad?"
            correctAnswers={["Kas"]}
            placeholder="Are"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Are dreams important to you?
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="see on?"
            correctAnswers={["Kes"]}
            placeholder="Who"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Who is this?
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="?"
            correctAnswers={["Kuidas läheb"]}
            placeholder="How are you"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            How are you?
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="sa elad?"
            correctAnswers={["Kus"]}
            placeholder="Where"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Where do you live?
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="kadus pilve taha."
            correctAnswers={["Kuu"]}
            placeholder="Moon"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            The moon disappeared behind the cloud.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore="Vasak"
            sentenceAfter="valutab."
            correctAnswers={["kõrv"]}
            placeholder="ear"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            My left ear hurts.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore="Saatuse karm"
            sentenceAfter="!"
            correctAnswers={["käsi"]}
            placeholder="hand"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Fate's cruel hand!
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore="Kõrge ja"
            sentenceAfter="trepp."
            correctAnswers={["lai"]}
            placeholder="wide"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            A high and wide staircase.
          </p>
        </li>

        <li className="mt-8">
          <InlineQuiz
            sentenceBefore="Kogu"
            sentenceAfter="oli leinarongis."
            correctAnswers={["linn"]}
            placeholder="city"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            The whole city was in a funeral procession.
          </p>
        </li><li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="?"
            correctAnswers={["Kas tõesti"]}
            placeholder="Really"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Really?
          </p>
        </li><li className="mt-8">
          <InlineQuiz
            sentenceBefore=""
            sentenceAfter="?"
            correctAnswers={["Kas tõesti"]}
            placeholder="Really"
          />
          <p className="text-sm text-gray-500 mt-1 ml-6 italic">
            Really?
          </p>
        </li>
      </ol>
    </main>
  );
}