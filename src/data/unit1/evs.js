// പരിസരപഠനം IV, ഭാഗം 1, ജീവികളും ചുറ്റുപാടും, pp. 7–25.
// Name | English name, clue | English clue. Each challenge ends with a learning note.
import { readingUnit } from './activities';

const lessons = [
  [
    'ആമ്പൽക്കുളം|At the pond',
    [
      ['മീൻ|Fish', 'ചിറകുകളും ചെകിളകളും ഉള്ള ജലജീവി|Swims with fins and breathes through gills'],
      ['തവള|Frog', 'കരയിൽ ചാടും, വെള്ളത്തിൽ നീന്തും|Hops on land and swims in water'],
      [
        'ആമ്പൽ|Water lily',
        'വെള്ളത്തിൽ ഇല വിരിക്കുന്ന പൂച്ചെടി|Flowering plant with floating leaves',
      ],
      ['കൊക്ക്|Heron', 'നീണ്ട കാലുകളുള്ള മീൻപിടിയൻ പക്ഷി|Long-legged bird hunting fish'],
      ['ആമ|Turtle', 'ഉറച്ച പുറന്തോടുള്ള ഇഴജന്തു|Reptile with a hard shell'],
      [
        'തുമ്പി|Dragonfly',
        'നാലു നീണ്ട ചിറകുകളുമായി വെള്ളത്തിനു മുകളിൽ പറക്കും|Insect with four long wings above the pond',
      ],
    ],
    [
      'കുളത്തിലെ സസ്യം ഏത്?|Which is a pond plant?',
      'ആമ്പൽ|Water lily',
      'ആമ|Turtle',
      'തവള|Frog',
      'ആമ്പലിന് വേരും ഇലയും പൂവുമുണ്ട്.|A water lily grows roots, leaves and flowers.',
    ],
    [
      'കുളത്തിലെ ജീവികളെ ശല്യപ്പെടുത്താതെ എങ്ങനെ പഠിക്കാം?|How can we study pond life without disturbing it?',
      'കരയിൽനിന്നു നിരീക്ഷിക്കാം|Watch from the bank',
      'കല്ലെറിയാം|Throw stones',
      'ചെടി പറിക്കാം|Pull up plants',
      'അകലെനിന്നു നോക്കിയാൽ സ്വാഭാവിക ചലനങ്ങൾ കാണാം.|Watch quietly to see natural behaviour.',
    ],
  ],

  [
    'ഞാവൽമരത്തിൽ|The jamun tree',
    [
      [
        'അണ്ണാൻ|Squirrel',
        'വാൽ ഉയർത്തി മരത്തിൽ ഓടുന്ന സസ്തനി|Bushy-tailed mammal running on branches',
      ],
      ['ചിലന്തി|Spider', 'എട്ടു കാലുള്ള വലനെയ്ത്തുകാരൻ|Eight-legged web maker'],
      ['മരയോന്ത്|Chameleon', 'നിറം മാറ്റാൻ കഴിയുന്ന ഇഴജന്തു|Reptile that can change colour'],
      ['ഉറുമ്പ്|Ant', 'വരിയായി നീങ്ങുന്ന ചെറുപ്രാണി|Small insect often walking in a line'],
      ['കിളി|Bird', 'തൂവലും കൊക്കും ഉള്ള ജീവി|Animal with feathers and a beak'],
      ['ഞാവൽ|Jamun', 'കടുംനിറമുള്ള പഴം തരുന്ന മരം|Tree bearing dark purple fruit'],
    ],
    [
      'മരത്തിൽ കിളിക്കൂടുണ്ട്. മരം പക്ഷിക്ക് നൽകുന്നതെന്ത്?|A bird nests in a tree. What does the tree provide?',
      'അഭയം|Shelter',
      'ചിറകുകൾ|Wings',
      'തൂവൽ|Feathers',
      'ചില്ലകൾ കൂടിനു താങ്ങാകുന്നു.|Branches support the nest.',
    ],
    [
      'ഒരേ മരത്തിൽ പല ജീവികളെ കണ്ടു. എന്തു മനസ്സിലാക്കാം?|Many animals share a tree. What does this show?',
      'ഒരു മരം പലർക്കും ആവാസമാണ്|One tree can house many animals',
      'മരത്തിന് ജീവനില്ല|Trees are lifeless',
      'എല്ലാം ഒരേ ഭക്ഷണം കഴിക്കുന്നു|All eat the same food',
      'മരം പലതരം ജീവികൾക്ക് ഇടം നൽകുന്നു.|A tree offers different animals places to live.',
    ],
  ],

  [
    'നിരീക്ഷണക്കുറിപ്പ്|Field notes',
    [
      ['തീയതി|Date', 'നിരീക്ഷണം നടത്തിയ ദിവസം|Day of the visit'],
      ['സ്ഥലം|Site', 'നിരീക്ഷണം നടത്തിയ ഇടം|Where we watched'],
      ['എണ്ണം|Count', 'എത്ര ജീവികളെ കണ്ടു എന്ന വിവരം|How many were seen'],
      ['ചിത്രം|Sketch', 'രൂപം വരച്ചുവയ്ക്കുന്ന രേഖ|A drawing of the shape'],
      ['ചലനം|Movement', 'നീന്തൽ, ചാട്ടം തുടങ്ങിയവ|Swimming or hopping'],
      ['ശബ്ദം|Sound', 'കിളിയുടെ പാട്ടുപോലെ കേൾക്കുന്നത്|What we hear, such as birdsong'],
    ],
    [
      'നേരിട്ടു കണ്ട വിവരം ഏത്?|Which is a direct observation?',
      'രണ്ട് തവളകൾ ചാടി|Two frogs jumped',
      'തവളയ്ക്ക് സങ്കടമാണ്|A frog feels sad',
      'എല്ലാ കുളവും ഇങ്ങനെയാണ്|Every pond is like this',
      'കണ്ട ചലനവും എണ്ണവും രേഖപ്പെടുത്താം.|Record the number and action you actually saw.',
    ],
    [
      '>നിരീക്ഷണം ക്രമത്തിലാക്കൂ|>Order the field study',
      'സ്ഥലം തിരഞ്ഞെടുക്കുക|Choose a site',
      'ജീവികളെ നിരീക്ഷിക്കുക|Watch the animals',
      'കണ്ടത് കുറിക്കുക|Record the findings',
      'നേരിട്ടു കണ്ട വിവരങ്ങളാണ് കുറിപ്പിന്റെ അടിസ്ഥാനം.|Field notes record what you observe.',
    ],
  ],

  [
    'മീനിന്റെ ശരീരം|Built to swim',
    [
      ['ചെകിളകൾ|Gills', 'വെള്ളത്തിൽ ലയിച്ച ഓക്സിജൻ എടുക്കുന്നു|Take in oxygen dissolved in water'],
      [
        'വാൽച്ചിറക്|Tail fin',
        'വശങ്ങളിലേക്ക് അടിച്ച് മുന്നോട്ടു നീക്കുന്നു|Sweeps sideways to push the fish forward',
      ],
      ['ചെതുമ്പൽ|Scales', 'ശരീരത്തെ പൊതിയുന്ന ചെറിയ പാളികൾ|Small protective plates on the body'],
      ['ശരീരാകൃതി|Body shape', 'രണ്ടറ്റവും കൂർത്ത നീണ്ട രൂപം|Streamlined outline with narrow ends'],
      ['കണ്ണുകൾ|Eyes', 'വെള്ളത്തിൽ കാഴ്ചയ്ക്ക് സഹായിക്കുന്നു|Help the fish see underwater'],
      ['വായ|Mouth', 'ആഹാരം അകത്തേക്കെടുക്കുന്ന ഭാഗം|Opening through which food enters'],
    ],
    [
      'മീനിന്റെ നടുഭാഗം വീതിയുള്ളതും അറ്റങ്ങൾ ഇടുങ്ങിയതും എന്തിനു സഹായിക്കുന്നു?|How do narrow ends help a fish?',
      'വെള്ളത്തിലൂടെ നീങ്ങാൻ|To move through water',
      'മരം കയറാൻ|To climb trees',
      'പറക്കാൻ|To fly',
      'ഈ ആകൃതി ജലത്തിന്റെ തടസ്സം കുറയ്ക്കുന്നു.|A streamlined shape reduces water resistance.',
    ],
    [
      'വഞ്ചിയുടെയും മീനിന്റെയും ഏതു പ്രത്യേകത താരതമ്യം ചെയ്യാം?|What feature can we compare in a canoe and a fish?',
      'മുൻഭാഗത്തിന്റെ ആകൃതി|Shape of the front',
      'ചെകിളകളുടെ എണ്ണം|Number of gills',
      'ചെതുമ്പലിന്റെ നിറം|Colour of scales',
      'ഇടുങ്ങിയ മുൻഭാഗം വെള്ളം വകഞ്ഞു നീങ്ങാൻ സഹായിക്കുന്നു.|A narrow front helps both move through water.',
    ],
  ],

  [
    'വെള്ളത്തിലെ സൗകര്യങ്ങൾ|Life in water',
    [
      [
        'വിരലുകൾക്കിടയിലെ ചർമം|Webbing',
        'തവളയുടെ കാലിനെ തുഴപോലെയാക്കുന്നു|Makes a frog’s foot work like a paddle',
      ],
      [
        'വായു അറകൾ|Air spaces',
        'ആമ്പലിന്റെ ഭാഗങ്ങൾ പൊങ്ങിക്കിടക്കാൻ സഹായിക്കുന്നു|Help water lily parts float',
      ],
      [
        'മെഴുകുപാളി|Waxy coat',
        'ഇലയിൽ വെള്ളം തുള്ളികളായി ഉരുളാൻ സഹായിക്കുന്നു|Lets water roll off a leaf in drops',
      ],
      [
        'നീണ്ട ഇലത്തണ്ട്|Long leaf stalk',
        'ചെളിയിൽനിന്ന് ഇലയെ ജലോപരിതലത്തിലെത്തിക്കുന്നു|Reaches from the mud to the water surface',
      ],
      [
        'വീതിയുള്ള ഇല|Broad leaf',
        'സൂര്യപ്രകാശം സ്വീകരിക്കാൻ വലിയ പരപ്പ്|Large surface to receive sunlight',
      ],
      ['വേര്|Root', 'ചെടിയെ അടിയിലെ ചെളിയിൽ ഉറപ്പിക്കുന്നു|Anchors the plant in mud'],
    ],
    [
      'തവളയുടെ കാൽവിരലുകൾ വിടർത്തുമ്പോൾ നീന്തൽ എളുപ്പമാകുന്നത് എങ്ങനെ?|Why spread webbed toes when swimming?',
      'കൂടുതൽ വെള്ളം പിന്നോട്ടു തള്ളാം|Push more water back',
      'ചിറകുകൾ വളരും|Wings grow',
      'ശരീരം ഉണങ്ങും|The body dries',
      'ചർമം തുഴയുടെ വിസ്തൃതി കൂട്ടുന്നു.|The webbing makes a wider paddle.',
    ],
    [
      'ആമ്പലിന്റെ ഇല പൊങ്ങിക്കിടന്നാലും ചെടി ഒഴുകിപ്പോകാത്തത് എന്തുകൊണ്ട്?|Why does a rooted water lily stay in place?',
      'വേര് ചെളിയിൽ പിടിച്ചിരിക്കുന്നു|Roots grip the mud',
      'പൂവിനു ഭാരമില്ല|Flowers weigh nothing',
      'മീൻ പിടിക്കുന്നു|Fish hold it',
      'പൊങ്ങിക്കിടക്കുന്നത് ഇലയാണ്. വേരുകൾ അടിയിലുണ്ട്.|The leaves float while the roots stay anchored.',
    ],
  ],

  [
    'മരുഭൂമിയിലെ ചെടികൾ|Desert plants',
    [
      ['മുള്ളുകൾ|Spines', 'കള്ളിച്ചെടിയിൽ ഇലകൾ മാറിയ രൂപം|Modified leaves on a cactus'],
      ['തടിച്ച തണ്ട്|Fleshy stem', 'കള്ളിച്ചെടിയുടെ ജലസംഭരണി|Stores water in a cactus'],
      [
        'പച്ചത്തണ്ട്|Green stem',
        'ഇലകൾക്കു പകരം ആഹാരം നിർമിക്കുന്ന ഭാഗം|Makes food in place of broad leaves',
      ],
      [
        'പടരുന്ന വേരുകൾ|Spreading roots',
        'ചെറിയ മഴയിൽ പല ഭാഗത്തുനിന്നും വെള്ളം വലിച്ചെടുക്കുന്നു|Collect light rain over a wide area',
      ],
      [
        'കട്ടിയുള്ള പുറംപാളി|Thick outer coat',
        'തണ്ടിന്റെ ഉപരിതലത്തിൽ ജലനഷ്ടം കുറയ്ക്കുന്നു|Reduces water loss from the stem surface',
      ],
      ['മരുഭൂമി|Desert', 'മഴ വളരെ കുറവുള്ള പ്രദേശം|Region with very little rain'],
    ],
    [
      'വലിയ ഇലകൾക്കു പകരം ചെറിയ മുള്ളുകൾ കൊണ്ടുള്ള നേട്ടം?|Why have spines instead of broad leaves?',
      'ജലനഷ്ടം കുറയും|Less water is lost',
      'കൂടുതൽ മഴ പെയ്യും|More rain falls',
      'മണൽ വെള്ളമാകും|Sand becomes water',
      'ഇലയുടെ പരപ്പ് കുറയുമ്പോൾ ജലനഷ്ടവും കുറയുന്നു.|A smaller exposed leaf area limits water loss.',
    ],
    [
      'ആമ്പലിനും കള്ളിച്ചെടിക്കും വ്യത്യസ്ത സവിശേഷതകൾ എന്തുകൊണ്ട്?|Why do water lilies and cacti differ?',
      'ജലലഭ്യത വ്യത്യസ്തമാണ്|Different water supply',
      'രണ്ടും ഒരേ സ്ഥലത്താണ്|They share one habitat',
      'രണ്ടിനും വേരില്ല|Neither has roots',
      'കുളത്തിലും മരുഭൂമിയിലും ലഭിക്കുന്ന വെള്ളത്തിന്റെ അളവ് വ്യത്യസ്തമാണ്.|Ponds and deserts offer different amounts of water.',
    ],
  ],

  [
    'മണലിലെ ജീവിതം|Living on sand',
    [
      ['ഒട്ടകം|Camel', 'പൂഞ്ഞയുള്ള മരുഭൂമിജീവി|Desert animal with a hump'],
      ['പരന്ന പാദം|Wide foot', 'മണലിൽ താഴാതെ നടക്കാൻ സഹായിക്കുന്നു|Spreads weight on loose sand'],
      [
        'നീണ്ട കൺപീലികൾ|Long eyelashes',
        'മണലിൽനിന്ന് കണ്ണുകളെ കാക്കുന്നു|Shield eyes from blowing sand',
      ],
      ['പൂഞ്ഞ|Hump', 'ഒട്ടകം കൊഴുപ്പ് സൂക്ഷിക്കുന്ന ശരീരഭാഗം|Part where a camel stores fat'],
      [
        'കംഗാരു എലി|Kangaroo rat',
        'വിത്തുകളിൽനിന്നും ജലം ലഭിക്കുന്ന ചെറിയ മരുജീവി|Small desert rodent that gets water from seeds',
      ],
      [
        'മാളം|Burrow',
        'പകൽച്ചൂടിൽനിന്നു രക്ഷ നേടുന്ന ഭൂഗർഭ ഒളിയിടം|Underground shelter from daytime heat',
      ],
    ],
    [
      'പൂഞ്ഞയിൽ വെള്ളമുണ്ടെന്ന് ഒരു കുട്ടി പറഞ്ഞു. തിരുത്തൂ.|What does a camel’s hump actually store?',
      'കൊഴുപ്പ്|Fat',
      'മണൽ|Sand',
      'കുടിവെള്ളം|Drinking water',
      'പൂഞ്ഞയിലെ കൊഴുപ്പ് ഊർജശേഖരമാണ്.|Fat in the hump is an energy reserve.',
    ],
    [
      'കംഗാരു എലി രാത്രി പുറത്തിറങ്ങുന്നതിന്റെ നേട്ടം?|Why come out at night in the desert?',
      'പകൽച്ചൂട് ഒഴിവാക്കാം|Avoid daytime heat',
      'കൂടുതൽ വെയിൽ കിട്ടും|Get more sunshine',
      'രാത്രി മാത്രം മഴ പെയ്യും|Rain falls only at night',
      'ചൂടു കുറഞ്ഞ സമയം ജലനഷ്ടം കുറയ്ക്കാനും സഹായിക്കുന്നു.|Cooler hours also help reduce water loss.',
    ],
  ],

  [
    'അനുകൂലനം|Adaptations',
    [
      [
        'പെൻഗ്വിൻ|Penguin',
        'തണുത്ത കടലിൽ നീന്തുന്ന പറക്കാത്ത പക്ഷി|Flightless bird swimming in cold seas',
      ],
      [
        'കൊഴുപ്പുപാളി|Fat layer',
        'തൊലിക്കടിയിൽ ചൂടു നഷ്ടപ്പെടാതെ കാക്കുന്നു|Insulates the body under the skin',
      ],
      ['തൂവലുകൾ|Feathers', 'പക്ഷിയുടെ പുറം പൊതിയുന്നു|Cover a bird’s body'],
      [
        'തുഴപോലുള്ള ചിറകുകൾ|Flippers',
        'പെൻഗ്വിനെ വെള്ളത്തിലൂടെ മുന്നോട്ടു നയിക്കുന്നു|Propel a penguin through water',
      ],
      [
        'കൂട്ടംചേരൽ|Huddling',
        'ഒന്നിച്ചുനിന്ന് ശരീരച്ചൂട് കാക്കുന്ന രീതി|Standing close together for warmth',
      ],
      [
        'അനുകൂലനം|Adaptation',
        'വാസസ്ഥലത്തു ജീവിക്കാൻ സഹായിക്കുന്ന സവിശേഷത|A feature that helps survival in a habitat',
      ],
    ],
    [
      'തണുപ്പിൽ ചൂട് നിലനിർത്തുന്ന മാതൃക ഏത്?|Which model shows insulation?',
      'കമ്പിളി പൊതിഞ്ഞ കുപ്പി|Bottle wrapped in wool',
      'തുറന്ന പാത്രം|Open dish',
      'വെറും ലോഹക്കപ്പ്|Bare metal cup',
      'കമ്പിളി ചൂടു നഷ്ടപ്പെടുന്നത് മന്ദഗതിയിലാക്കുന്നു.|Wool slows heat loss.',
    ],
    [
      'തവളയുടെ വിരൽച്ചർമവും പെൻഗ്വിന്റെ തുഴച്ചിറകും എന്തിനു സഹായിക്കുന്നു?|Webbed feet and flippers both help with what?',
      'നീന്താൻ|Swimming',
      'കുഴിയെടുക്കാൻ|Digging',
      'മരം കയറാൻ|Climbing trees',
      'രണ്ടിനും വെള്ളം പിന്നോട്ടു തള്ളാനാകും.|Both push water backwards.',
    ],
  ],

  [
    'വാസസ്ഥലങ്ങൾ|Where they live',
    [
      ['മീൻ|Fish', 'ചെകിളകൾ ഉപയോഗിച്ച് വെള്ളത്തിൽ ജീവിക്കുന്നു|Lives underwater using gills'],
      ['ആട്|Goat', 'കരയിൽ പുല്ലു തിന്നു നടക്കുന്ന വളർത്തുമൃഗം|Domestic land animal that grazes'],
      ['തവള|Frog', 'കരയിലും വെള്ളത്തിലും കഴിയുന്ന ഉഭയജീവി|Amphibian at home on land and in water'],
      ['മണ്ണിര|Earthworm', 'നനവുള്ള മണ്ണിൽ തുരങ്കമുണ്ടാക്കുന്നു|Tunnels through moist soil'],
      [
        'വവ്വാൽ|Bat',
        'പകൽ തലകീഴായി തൂങ്ങുന്ന പറക്കുന്ന സസ്തനി|Flying mammal that hangs upside down',
      ],
      [
        'ഒട്ടകം|Camel',
        'വരണ്ട മണൽപ്രദേശത്തു നടക്കാൻ അനുയോജ്യമായ പാദങ്ങൾ|Feet suited to dry sandy land',
      ],
    ],
    [
      'കൂട്ടത്തിൽ വെള്ളത്തിൽ മാത്രം ജീവിക്കുന്നത്?|Which lives only in water?',
      'ചെമ്മീൻ|Prawn',
      'ആട്|Goat',
      'തവള|Frog',
      'ചെമ്മീൻ ജലജീവിയാണ്. തവള കരയിലും കഴിയുന്നു.|Prawns live in water. Frogs also use land.',
    ],
    [
      'മണ്ണിരയെ നിരീക്ഷിക്കാൻ ഏത് ഇടം തിരഞ്ഞെടുക്കും?|Where would you look for earthworms?',
      'നനഞ്ഞ ഇലകൾക്കടിയിൽ|Under damp leaves',
      'വരണ്ട മേൽക്കൂരയിൽ|On a dry roof',
      'കടലിന്റെ നടുവിൽ|In the open sea',
      'നനവുള്ള ജൈവാംശം നിറഞ്ഞ മണ്ണ് മണ്ണിരയ്ക്ക് യോജിക്കുന്നു.|Earthworms favour damp soil rich in decaying matter.',
    ],
  ],

  [
    'ആവാസം|Habitat',
    [
      [
        'ആവാസം|Habitat',
        'ഒരു ജീവി സ്വാഭാവികമായി കഴിയുന്ന ചുറ്റുപാട്|Surroundings where an organism lives',
      ],
      ['ആഹാരം|Food', 'വളരാനും ഊർജം നേടാനും കഴിക്കുന്നത്|Eaten for growth and energy'],
      ['ജലം|Water', 'ദാഹം തീർക്കുന്ന ദ്രാവകം|Liquid that quenches thirst'],
      ['വായു|Air', 'ശ്വസിക്കാൻ ചുറ്റുമുള്ള വാതകമിശ്രിതം|Mixture of gases around us'],
      [
        'അഭയം|Shelter',
        'ശത്രുക്കളിൽനിന്നും മഴയിൽനിന്നും സംരക്ഷണം നൽകുന്ന ഇടം|Place of protection from predators and rain',
      ],
      ['പ്രജനനം|Reproduction', 'പുതിയ തലമുറ ഉണ്ടാകുന്ന പ്രക്രിയ|Process that produces young ones'],
    ],
    [
      'കൊക്ക് കുളത്തിൽ പതിവായി വരാൻ ഒരു കാരണം?|Why might a heron visit a pond?',
      'ചെറുമീൻ കിട്ടും|It finds small fish',
      'മണൽക്കൂന വേണം|It needs sand dunes',
      'അതിന് ചിറകില്ല|It has no wings',
      'കുളം കൊക്കിന്റെ ആഹാരസ്രോതസ്സാണ്.|The pond provides food for the heron.',
    ],
    [
      'കുളം വറ്റുമ്പോൾ മീനിന് ആദ്യം നഷ്ടമാകുന്നത്?|What does a fish lose when a pond dries up?',
      'ജലാവാസം|Its watery habitat',
      'ചെതുമ്പൽ|Its scales',
      'വാൽ|Its tail',
      'ജലമില്ലാതായാൽ അവിടെ മീനിന് കഴിയാനാകില്ല.|Fish depend on water to live.',
    ],
  ],

  [
    'പലതരം ആവാസങ്ങൾ|Different habitats',
    [
      ['വനം|Forest', 'ധാരാളം മരങ്ങൾ വളരുന്ന പ്രകൃതിദത്ത ആവാസം|Natural habitat with many trees'],
      ['കടൽ|Sea', 'വിശാലമായ ഉപ്പുവെള്ള ആവാസം|Large saltwater habitat'],
      ['മരുഭൂമി|Desert', 'മഴ കുറഞ്ഞ വരണ്ട ആവാസം|Dry habitat with little rainfall'],
      ['പുഴ|River', 'സ്വാഭാവികമായി ഒഴുകുന്ന ജലപാത|Naturally flowing watercourse'],
      ['പാടം|Paddy field', 'മനുഷ്യർ നെല്ലു കൃഷി ചെയ്യുന്ന സ്ഥലം|Land cultivated for rice'],
      ['അക്വേറിയം|Aquarium', 'മീൻ വളർത്താൻ ഒരുക്കിയ ടാങ്ക്|Tank set up for fish'],
    ],
    [
      'മനുഷ്യനിർമിത ആവാസം ഏത്?|Which habitat is created by people?',
      'സ്കൂൾ പൂന്തോട്ടം|School garden',
      'സ്വാഭാവിക വനം|Natural forest',
      'കടൽ|Sea',
      'സ്കൂളിൽ കുട്ടികൾ ചെടികൾ നട്ട് പൂന്തോട്ടം ഒരുക്കുന്നു.|Children plant and maintain the garden.',
    ],
    [
      'പൂന്തോട്ടവും വനവും തമ്മിൽ പൊതുവായതെന്ത്?|What do a garden and a forest share?',
      'പല ജീവികൾക്കും ഇടം നൽകുന്നു|Both support living things',
      'രണ്ടും മനുഷ്യർ നിർമിച്ചതാണ്|Both are built by people',
      'രണ്ടിലും ജലമില്ല|Both lack water',
      'പ്രകൃതിദത്തവും മനുഷ്യനിർമിതവുമായ ഇടങ്ങളിൽ ജീവികൾ ഉണ്ടാകാം.|Both natural and human-made habitats can support life.',
    ],
  ],

  [
    'ജീവനുണ്ടോ?|Living or non-living?',
    [
      ['മണ്ണ്|Soil', 'വേരുകൾ ഉറയ്ക്കുന്ന അജീവഘടകം|Non-living material that holds roots'],
      [
        'സൂര്യപ്രകാശം|Sunlight',
        'സസ്യങ്ങൾക്ക് ആഹാരനിർമാണത്തിന് വേണ്ട വെളിച്ചം|Light plants use to make food',
      ],
      ['പുല്ല്|Grass', 'പുൽച്ചാടി തിന്നുന്ന പച്ചസസ്യം|Green plant eaten by grasshoppers'],
      ['പുൽച്ചാടി|Grasshopper', 'ചാടി നടക്കുന്ന ആറുകാലുള്ള ജീവി|Jumping six-legged animal'],
      [
        'കല്ല്|Rock',
        'വളരുകയോ ശ്വസിക്കുകയോ ചെയ്യാത്ത കട്ടിയുള്ള വസ്തു|Hard object that does not grow or breathe',
      ],
      ['കൂൺ|Mushroom', 'അഴുകുന്ന തടിയിൽ വളരാവുന്ന ഫംഗസ്|Fungus that can grow on rotting wood'],
    ],
    [
      'ജീവനുള്ളവ മാത്രമുള്ള കൂട്ടം?|Which group contains only living things?',
      'മരം, ഉറുമ്പ്, കൂൺ|Tree, ant, mushroom',
      'മരം, ജലം, പക്ഷി|Tree, water, bird',
      'മണ്ണ്, കല്ല്, പുല്ല്|Soil, stone, grass',
      'മരം, ഉറുമ്പ്, കൂൺ എന്നിവ വളരുകയും ശ്വസിക്കുകയും ചെയ്യുന്നു.|Trees, ants and fungi grow and respire.',
    ],
    [
      'മണ്ണിൽ മണ്ണിരയുണ്ട്. ഏതാണ് ജീവനുള്ള ഘടകം?|An earthworm is in soil. Which part is living?',
      'മണ്ണിര|Earthworm',
      'മണൽത്തരി|Sand grain',
      'വെള്ളത്തുള്ളി|Water drop',
      'മണ്ണിൽ അജീവഘടകങ്ങളും ജീവികളും ഒരുമിച്ചുണ്ട്.|Soil contains both living organisms and non-living materials.',
    ],
  ],

  [
    'ആവാസവ്യവസ്ഥ|Ecosystems',
    [
      ['സൂര്യൻ|Sun', 'പുല്ലിന് പ്രകാശോർജം നൽകുന്നു|Supplies light energy to grass'],
      ['പുല്ല്|Grass', 'ഇലകളിൽ ആഹാരം നിർമിക്കുന്നു|Makes food in its leaves'],
      ['പുൽച്ചാടി|Grasshopper', 'പുല്ലു തിന്നുന്ന ചെറുപ്രാണി|Insect that eats grass'],
      [
        'തവള|Frog',
        'നീണ്ട നാവുകൊണ്ട് പ്രാണികളെ പിടിക്കുന്ന ഉഭയജീവി|Amphibian that catches insects with its tongue',
      ],
      [
        'പാമ്പ്|Snake',
        'തവളയെ വിഴുങ്ങാൻ കഴിയുന്ന കാലില്ലാത്ത ഇഴജന്തു|Legless reptile that may swallow a frog',
      ],
      ['പരുന്ത്|Eagle', 'പാമ്പിനെ ഇരയാക്കുന്ന പക്ഷി|Bird that can prey on snakes'],
    ],
    [
      'ആവാസവ്യവസ്ഥയിൽ എന്തൊക്കെ ഉൾപ്പെടുന്നു?|What makes up an ecosystem?',
      'ജീവികളും അജീവഘടകങ്ങളും അവയുടെ ബന്ധങ്ങളും|Living and non-living parts and their links',
      'മൃഗങ്ങൾ മാത്രം|Animals alone',
      'ജലം മാത്രം|Water alone',
      'ജീവികൾ പരസ്പരവും മണ്ണ്, ജലം തുടങ്ങിയവയുമായും ബന്ധപ്പെടുന്നു.|Organisms interact with one another and their surroundings.',
    ],
    [
      '>ഭക്ഷണത്തിൽനിന്ന് അത് തിന്നുന്ന ജീവിയിലേക്ക് അടുക്കൂ|>Order from food to eater',
      'പുല്ല്|Grass',
      'പുൽച്ചാടി|Grasshopper',
      'തവള|Frog',
      'പാമ്പ്|Snake',
      'പുൽച്ചാടി പുല്ലും തവള പുൽച്ചാടിയെയും പാമ്പ് തവളയെയും തിന്നാം.|Each organism here can eat the one before it.',
    ],
  ],

  [
    'കുന്നിന്റെ കഥ|The hill speaks',
    [
      ['വേരുകൾ|Roots', 'മണ്ണിനെ ചേർത്തുപിടിക്കുന്ന സസ്യഭാഗം|Plant parts that bind soil'],
      ['മണ്ണൊലിപ്പ്|Soil erosion', 'മേൽമണ്ണ് വെള്ളത്തിൽ ഒലിച്ചുപോകൽ|Topsoil being washed away'],
      ['ഉറവ|Spring', 'ഭൂമിയിൽനിന്നു വെള്ളം പുറത്തുവരുന്ന ഇടം|Place where groundwater emerges'],
      [
        'കുന്നിടിക്കൽ|Levelling hills',
        'മണ്ണു നീക്കി കുന്ന് നിരപ്പാക്കൽ|Removing earth to flatten a hill',
      ],
      [
        'മരംമുറി|Tree felling',
        'കിളികളുടെ കൂടുള്ള മരങ്ങളും നഷ്ടമാകുന്ന പ്രവൃത്തി|Cutting down trees that may hold nests',
      ],
      [
        'വനവൽക്കരണം|Afforestation',
        'മരങ്ങൾ നട്ടുവളർത്തി വനമുണ്ടാക്കൽ|Growing trees to establish a forest',
      ],
    ],
    [
      'കുന്നിലെ ചെടികൾ നീക്കിയാൽ മഴയിൽ എന്ത് വർധിക്കാം?|What may increase after a slope loses its plants?',
      'മണ്ണൊലിപ്പ്|Soil erosion',
      'വേരുകളുടെ എണ്ണം|Number of roots',
      'കിളിക്കൂടുകളുടെ എണ്ണം|Number of nests',
      'വേരുകളുടെ പിടിയില്ലാത്ത മണ്ണ് വേഗം ഒലിച്ചുപോകാം.|Without roots, soil can wash away more easily.',
    ],
    [
      'കുന്നിന്റെ ആത്മകഥയ്ക്ക് ചേരുന്ന വരി?|Which line could the hill itself say?',
      'എന്റെ മരങ്ങൾ മുറിച്ചപ്പോൾ കിളികൾ പോയി.|When my trees were cut, the birds left.',
      'അവൻ എന്റെ ചിറക് കണ്ടു.|He saw my wings.',
      'ഞാൻ കടലിൽ നീന്തി.|I swam in the sea.',
      'കുന്നിലെ മരങ്ങൾ പക്ഷികൾക്ക് അഭയമാണ്.|Trees on a hill shelter birds.',
    ],
  ],

  [
    'മണ്ണിന്റെ ആരോഗ്യം|Healthy soil',
    [
      ['മണ്ണിര|Earthworm', 'മണ്ണിൽ വഴികളുണ്ടാക്കുന്ന ജീവി|Animal making tunnels in soil'],
      ['ഇലച്ചവറ്|Leaf litter', 'മണ്ണിനു മുകളിൽ വീണ ഇലകൾ|Fallen leaves covering soil'],
      [
        'കമ്പോസ്റ്റ്|Compost',
        'അഴുകിയ ജൈവാവശിഷ്ടങ്ങളിൽനിന്നുള്ള വളം|Manure made from decomposed organic waste',
      ],
      [
        'പ്ലാസ്റ്റിക്|Plastic',
        'മണ്ണിൽ ഏറെക്കാലം നിലനിൽക്കുന്ന കൃത്രിമ വസ്തു|Synthetic material that can persist in soil',
      ],
      [
        'കീടനാശിനി|Pesticide',
        'കീടങ്ങളെ നിയന്ത്രിക്കാൻ ഉപയോഗിക്കുന്ന വസ്തു|Substance used to control pests',
      ],
      [
        'രാസവളം|Chemical fertiliser',
        'വിളകൾക്ക് പോഷകങ്ങൾ നൽകുന്ന രാസവസ്തു|Chemical added to supply crop nutrients',
      ],
    ],
    [
      'മണ്ണിലെ ഉപകാരികളെയും ബാധിക്കാവുന്ന പ്രവൃത്തി?|What can harm helpful soil animals too?',
      'അമിതമായി കീടനാശിനി തളിക്കൽ|Excessive pesticide spraying',
      'മാലിന്യം വേർതിരിക്കൽ|Sorting waste',
      'ചെടിക്ക് താങ്ങു കൊടുക്കൽ|Supporting a plant',
      'ചില കീടനാശിനികൾ മറ്റു ജീവികളെയും ബാധിക്കും.|Some pesticides affect organisms besides the pest.',
    ],
    [
      '>ഇലകളിൽനിന്നു വളം ലഭിക്കുന്ന ക്രമം|>Order the compost story',
      'ഉണങ്ങിയ ഇലകൾ ശേഖരിച്ചു|Collected dry leaves',
      'കമ്പോസ്റ്റ് കുഴിയിൽ ഇട്ടു|Placed them in a compost pit',
      'ഇലകൾ അഴുകി|Leaves decomposed',
      'വളം ലഭിച്ചു|Got compost',
      'ജൈവാവശിഷ്ടങ്ങൾ അഴുകിയാണ് കമ്പോസ്റ്റ് ഉണ്ടാകുന്നത്.|Organic waste breaks down into compost.',
    ],
  ],

  [
    'വായുമലിനീകരണം|Air pollution',
    [
      ['പുകക്കുഴൽ|Chimney', 'ഫാക്ടറിയിലെ പുക പുറത്തേക്കുള്ള കുഴൽ|Outlet for factory smoke'],
      [
        'വാഹനപ്പുക|Exhaust fumes',
        'ഇന്ധനം കത്തിച്ച് ഓടുന്ന വണ്ടിയിൽനിന്നുള്ള പുക|Fumes from fuel-burning vehicles',
      ],
      ['കാട്ടുതീ|Forest fire', 'വനപ്രദേശത്ത് പടരുന്ന തീ|Fire spreading through woodland'],
      ['പൊടി|Dust', 'വരണ്ട മണ്ണിൽനിന്ന് ഉയരുന്ന നേർത്ത കണങ്ങൾ|Fine particles lifted from dry soil'],
      [
        'പുകവലി|Smoking',
        'പുകയില കത്തിച്ച് പുക വലിച്ചെടുക്കുന്ന ശീലം|Inhaling smoke from burning tobacco',
      ],
      [
        'വായുമലിനീകരണം|Air pollution',
        'ദോഷകരമായ വസ്തുക്കൾ വായുവിൽ കലരൽ|Harmful substances mixing with air',
      ],
    ],
    [
      'വാഹനപ്പുക കുറയ്ക്കാൻ സഹായിക്കുന്ന ശീലം?|Which habit can reduce vehicle fumes?',
      'പൊതുവാഹനം പങ്കിടൽ|Sharing public transport',
      'വെറുതെ എൻജിൻ ഓണാക്കൽ|Leaving engines idling',
      'ഓരോരുത്തർക്കും ഓരോ കാർ|A separate car for each person',
      'പലരും ഒരു ബസ്സിൽ പോയാൽ റോഡിലെ കാറുകളുടെ എണ്ണം കുറയാം.|One bus can replace many car trips.',
    ],
    [
      'പ്ലാസ്റ്റിക് കത്തിക്കുന്നതിലെ പ്രശ്നം?|Why avoid burning plastic?',
      'ദോഷകരമായ പുക ഉയരും|Harmful fumes are released',
      'വായു ശുദ്ധമാകും|Air is cleaned',
      'മഴ ഉറപ്പാകും|It guarantees rain',
      'പ്ലാസ്റ്റിക് വേർതിരിച്ചു ശേഖരിക്കണം.|Collect plastic separately to keep it out of fires.',
    ],
  ],

  [
    'ജലമലിനീകരണം|Water pollution',
    [
      [
        'എണ്ണച്ചോർച്ച|Oil spill',
        'ബോട്ടിൽനിന്ന് ഇന്ധനം വെള്ളത്തിൽ പരക്കൽ|Fuel spreading on water from a boat',
      ],
      ['മലിനജലം|Wastewater', 'ഉപയോഗശേഷം അഴുക്കു കലർന്ന വെള്ളം|Water carrying waste after use'],
      [
        'പ്ലാസ്റ്റിക് വല|Plastic net',
        'ഉപേക്ഷിച്ചാൽ മീനുകൾ കുടുങ്ങാവുന്ന വസ്തു|Discarded mesh that can trap fish',
      ],
      [
        'കൃഷിയിടത്തിലെ ഒഴുക്ക്|Farm runoff',
        'വളവും കീടനാശിനിയും പുഴയിലെത്തിക്കുന്ന മഴവെള്ളം|Rainwater carrying farm chemicals into rivers',
      ],
      [
        'ശുദ്ധീകരണം|Treatment',
        'മാലിന്യങ്ങൾ ജലത്തിൽനിന്നു നീക്കുന്ന പ്രക്രിയ|Process of removing pollutants from water',
      ],
      [
        'ജലസംരക്ഷണം|Water conservation',
        'ജലം പാഴാകാതെയും മലിനമാകാതെയും സൂക്ഷിക്കൽ|Preventing water waste and pollution',
      ],
    ],
    [
      'കുളത്തിൽ മാലിന്യം തള്ളിയാൽ ആരെ ബാധിക്കും?|Who is affected by waste dumped in a pond?',
      'മീനിനെയും ജലം ഉപയോഗിക്കുന്നവരെയും|Fish and people using the water',
      'കരയിലെ കല്ലുകളെ മാത്രം|Only rocks on land',
      'ആരെയും ബാധിക്കില്ല|Nobody',
      'ഒരേ ജലത്തെ പല ജീവികളും ആശ്രയിക്കുന്നു.|Many organisms depend on the same water.',
    ],
    [
      'പുഴ മലിനമാകുന്നതു തടയാൻ യോജിച്ച നിർദേശം?|How can a factory protect a river?',
      'മലിനജലം ശുദ്ധീകരിക്കുക|Treat wastewater',
      'മാലിന്യം രാത്രിയിൽ ഒഴുക്കുക|Dump waste at night',
      'പുഴയോരത്ത് മാലിന്യം കൂട്ടുക|Pile waste on the bank',
      'ദോഷകരമായ വസ്തുക്കൾ ജലാശയത്തിലെത്തുന്നത് തടയണം.|Keep harmful substances out of water bodies.',
    ],
  ],

  [
    'പ്രകൃതിയിലെ മാറ്റങ്ങൾ|Changes in nature',
    [
      [
        'ഉരുൾപൊട്ടൽ|Landslide',
        'മലഞ്ചെരിവിൽ മണ്ണും പാറയും താഴേക്കു നീങ്ങുന്നു|Soil and rock rush down a slope',
      ],
      ['പ്രളയം|Flood', 'സാധാരണ വരണ്ട കര വെള്ളത്തിനടിയാകുന്നു|Water covers normally dry land'],
      [
        'വരൾച്ച|Drought',
        'ദീർഘകാലം മഴ കുറയുന്നതുമൂലമുള്ള ജലക്ഷാമം|Water shortage after a long dry period',
      ],
      ['ഭൂകമ്പം|Earthquake', 'ഭൂമി പെട്ടെന്ന് കുലുങ്ങുന്നു|Ground shakes suddenly'],
      [
        'ചുഴലിക്കാറ്റ്|Cyclone',
        'ശക്തമായ കാറ്റ് ചുഴിയായി വീശുന്ന കാലാവസ്ഥാപ്രതിഭാസം|A powerful rotating storm',
      ],
      [
        'മുന്നറിയിപ്പ്|Warning',
        'അപകടസാധ്യത നേരത്തെ അറിയിക്കുന്ന സന്ദേശം|Message that alerts us to possible danger',
      ],
    ],
    [
      'വാർത്തയിൽ “പുഴ കരകവിഞ്ഞ് വീടുകളിൽ വെള്ളം കയറി”. ഏത് സംഭവം?|A river overflowed into houses. Which event?',
      'പ്രളയം|Flood',
      'വരൾച്ച|Drought',
      'ഭൂകമ്പം|Earthquake',
      'വെള്ളം കരയിലേക്കു വ്യാപിക്കുന്നതാണ് സൂചന.|The clue is water spreading over land.',
    ],
    [
      'മഴയില്ലാതെ കിണറുകൾ വറ്റുന്നു. ഏതു വിവരം കൂടി അന്വേഷിക്കാം?|Wells are drying up. Which record is most useful?',
      'കഴിഞ്ഞ മാസങ്ങളിലെ മഴ|Rainfall over recent months',
      'വണ്ടികളുടെ നിറം|Vehicle colours',
      'പുസ്തകങ്ങളുടെ വില|Book prices',
      'മഴയുടെ കുറവും ജലലഭ്യതയും തമ്മിൽ ബന്ധമുണ്ട്.|Rainfall affects the water available.',
    ],
  ],

  [
    'മാലിന്യം വേർതിരിക്കാം|Sort the waste',
    [
      ['ജൈവമാലിന്യം|Organic waste', 'പഴത്തൊലിയും ഭക്ഷണാവശിഷ്ടവും|Fruit peels and leftover food'],
      ['ചില്ലുമാലിന്യം|Glass waste', 'പൊട്ടിയ കണ്ണാടിക്കുപ്പി|Broken glass bottle'],
      ['കടലാസ് മാലിന്യം|Paper waste', 'ഉപേക്ഷിച്ച പഴയ പത്രങ്ങൾ|Discarded newspapers'],
      ['ഇലക്ട്രോണിക് മാലിന്യം|E-waste', 'ഉപയോഗശൂന്യമായ മൊബൈൽ ഫോൺ|Discarded mobile phone'],
      ['ലോഹമാലിന്യം|Metal waste', 'ഉപേക്ഷിച്ച ഇരുമ്പുകഷണം|Discarded piece of iron'],
      ['പ്ലാസ്റ്റിക് മാലിന്യം|Plastic waste', 'കളഞ്ഞ പോളിത്തീൻ സഞ്ചി|Discarded polythene bag'],
    ],
    [
      'വീണ്ടും ഉപയോഗിക്കുന്നതിന് ഉദാഹരണം?|Which is an example of reuse?',
      'പഴയ ടിൻ പെൻസിൽ പാത്രമാക്കൽ|Using an old tin as a pencil holder',
      'ടിൻ കുളത്തിൽ തള്ളൽ|Throwing the tin in a pond',
      'പുതിയ ടിൻ വാങ്ങൽ|Buying a new tin',
      'അതേ വസ്തുവിന് മറ്റൊരു ഉപയോഗം കണ്ടെത്തി.|The same item gets a new use.',
    ],
    [
      'സ്കൂൾ സർവേയിൽ ഓരോ വീട്ടിലും ഒരേ ചോദ്യം ചോദിക്കുന്നത് എന്തിന്?|Why ask each home the same survey question?',
      'മറുപടികൾ താരതമ്യം ചെയ്യാൻ|To compare responses',
      'ഒരേ ഉത്തരം കിട്ടാൻ|To force identical answers',
      'പേരുകൾ പഠിക്കാൻ|To memorise names',
      'ഒരേ ചോദ്യം ചോദിച്ചാൽ വ്യത്യസ്ത രീതികൾ താരതമ്യം ചെയ്യാം.|A common question helps compare different practices.',
    ],
  ],

  [
    'പരിസ്ഥിതി അന്വേഷണസംഘം|Eco detectives',
    [
      [
        'നിരീക്ഷണം|Observation',
        'സ്ഥലത്തു ചെന്നു നേരിട്ടു പരിശോധിക്കൽ|Watching closely at the site',
      ],
      [
        'അഭിമുഖം|Interview',
        'ഒരാളോടു ചോദ്യങ്ങൾ ചോദിച്ച് വിവരം നേടൽ|Learning by asking someone questions',
      ],
      ['പട്ടിക|Table', 'വരികളിലും നിരകളിലും വിവരം ക്രമീകരിക്കൽ|Arranging data in rows and columns'],
      [
        'താരതമ്യം|Comparison',
        'സാമ്യവും വ്യത്യാസവും കണ്ടെത്തൽ|Finding similarities and differences',
      ],
      ['നിഗമനം|Conclusion', 'തെളിവുകളിൽനിന്ന് എത്തുന്ന ആശയം|Idea reached from evidence'],
      [
        'പോസ്റ്റർ|Poster',
        'ചിത്രവും ചെറിയ സന്ദേശവും ചേർന്ന പ്രചാരണപത്രം|Display with a picture and a short message',
      ],
    ],
    [
      'അഞ്ചു വീടുകളിൽ മൂന്നെണ്ണം കമ്പോസ്റ്റ് ഉണ്ടാക്കുന്നു. ശരിയായ റിപ്പോർട്ട് ഏത്?|Three of five homes make compost. Which report is fair?',
      'പഠിച്ച അഞ്ചിൽ മൂന്ന് വീടുകൾ|Three of the five surveyed homes',
      'ഗ്രാമത്തിലെ എല്ലാ വീടുകളും|Every home in the village',
      'ഒരു വീടും ഇല്ല|No homes',
      'സർവേ നടത്തിയ വീടുകളെക്കുറിച്ചാണ് തെളിവുള്ളത്.|The evidence covers only the homes surveyed.',
    ],
    [
      '>കുളം സംരക്ഷിക്കാനുള്ള പഠനം ക്രമപ്പെടുത്തൂ|>Order a pond study',
      'പഠനചോദ്യം തയ്യാറാക്കി|Set a study question',
      'വിവരങ്ങൾ ശേഖരിച്ചു|Collected evidence',
      'കണ്ടെത്തലുകൾ വിലയിരുത്തി|Studied the findings',
      'നിർദേശങ്ങൾ അവതരിപ്പിച്ചു|Shared suggestions',
      'കണ്ടെത്തിയ വിവരങ്ങളെ അടിസ്ഥാനമാക്കിയാണ് നിർദേശങ്ങൾ നൽകുന്നത്.|Use the evidence to make suggestions.',
    ],
  ],
];

const checks = [
  [
    'ഒരേ കുളത്തിൽ സസ്യങ്ങളും ജന്തുക്കളും ജീവിക്കുന്നു.|Plants and animals can live in the same pond.',
    true,
    'ആമ്പൽ സസ്യവും തവള ജന്തുവുമാണ്.|A water lily is a plant and a frog is an animal.',
  ],
  [
    'ചിലന്തിക്കും ഉറുമ്പിനും ഒരേ എണ്ണം കാലുകളാണ്.|A spider and an ant have the same number of legs.',
    false,
    'ചിലന്തിക്ക് എട്ടും ഉറുമ്പിന് ആറും കാലുകളുണ്ട്.|A spider has eight legs and an ant has six.',
  ],
  [
    'മൂന്നു തുമ്പികളെ കണ്ടപ്പോൾ മൂന്നെണ്ണം എന്നു കുറിക്കുന്നത് നിരീക്ഷണമാണ്.|Recording three dragonflies after seeing three is an observation.',
    true,
    'കണ്ടതിന്റെ എണ്ണമാണ് കുറിച്ചത്.|The count describes what you saw.',
  ],
  [
    'വെള്ളത്തിൽ അലിഞ്ഞ ഓക്സിജൻ എടുക്കാൻ മീനിനെ സഹായിക്കുന്നത് വാൽച്ചിറകാണ്.|The tail fin takes in oxygen dissolved in water.',
    false,
    'ചെകിളകൾ ശ്വസനത്തിനും വാൽച്ചിറക് നീന്തലിനും സഹായിക്കുന്നു.|Gills help fish breathe. The tail fin helps them swim.',
  ],
  [
    'വിരലുകൾക്കിടയിലെ ചർമം തവളയ്ക്ക് നീന്താൻ സഹായകമാണ്.|Webbed feet help a frog swim.',
    true,
    'വെള്ളം പിന്നിലേക്കു തള്ളാൻ കൂടുതൽ പരപ്പ് കിട്ടുന്നു.|Webbing gives a larger surface to push water back.',
  ],
  [
    'കള്ളിച്ചെടിയുടെ മുള്ളുകൾ ഇലകളിലൂടെ നഷ്ടപ്പെടുന്ന വെള്ളം കുറയ്ക്കുന്നു.|Cactus spines help reduce water loss.',
    true,
    'വീതിയുള്ള ഇലകളെക്കാൾ മുള്ളുകളുടെ പരപ്പ് കുറവാണ്.|Spines expose less surface than broad leaves.',
  ],
  [
    'ഒട്ടകത്തിന്റെ പൂഞ്ഞയിൽ ഒരു സഞ്ചി നിറയെ വെള്ളമാണുള്ളത്.|A camel carries a bag of water in its hump.',
    false,
    'പൂഞ്ഞയിൽ സംഭരിക്കുന്നത് കൊഴുപ്പാണ്.|The hump stores fat.',
  ],
  [
    'പെൻഗ്വിനുകൾ ചേർന്നുനിൽക്കുമ്പോൾ കൂടുതൽ ചൂട് നഷ്ടമാകും.|Penguins lose more heat when they huddle.',
    false,
    'ചേർന്നുനിന്നാൽ തണുത്ത കാറ്റേൽക്കുന്ന ഭാഗം കുറയും.|Huddling reduces exposure to cold wind.',
  ],
  [
    'മണ്ണിരയെ കണ്ടെത്താൻ നനവുള്ള മണ്ണിൽ നോക്കാം.|Damp soil is a good place to look for earthworms.',
    true,
    'തൊലിയുടെ നനവ് ശ്വസനത്തിന് സഹായിക്കുന്നു.|Moist skin helps earthworms breathe.',
  ],
  [
    'ആവാസം ഒരു ജീവിക്ക് ഭക്ഷണം മാത്രം നൽകുന്നു.|A habitat provides only food.',
    false,
    'വെള്ളവും വായുവും അഭയവും ആവശ്യമാണ്.|Living things also need water, air and shelter.',
  ],
  [
    'മനുഷ്യർ ഒരുക്കിയ പൂന്തോട്ടവും ചിത്രശലഭത്തിന് ആവാസമാകാം.|A garden planted by people can be a butterfly habitat.',
    true,
    'പൂക്കളിൽനിന്ന് തേനെടുക്കാം.|Flowers can supply nectar.',
  ],
  [
    'കൂൺ ചലിക്കാത്തതിനാൽ അതിന് ജീവനില്ല.|A mushroom is non-living because it stays in one place.',
    false,
    'കൂൺ വളരുന്ന ഒരു ജീവിയാണ്.|Mushrooms grow and are living things.',
  ],
  [
    'പുൽച്ചാടികളുടെ എണ്ണം വളരെ കുറഞ്ഞാൽ അവയെ തിന്നുന്ന തവളയ്ക്ക് ഭക്ഷണം കുറയാം.|Fewer grasshoppers may mean less food for frogs.',
    true,
    'ഭക്ഷ്യശൃംഖലയിലെ ജീവികൾ പരസ്പരം ബന്ധപ്പെട്ടിരിക്കുന്നു.|The animals are linked through their food chain.',
  ],
  [
    'മരങ്ങൾ വെട്ടിയാൽ മഴയിൽ മണ്ണൊലിപ്പ് എപ്പോഴും കുറയും.|Cutting down trees always reduces soil erosion in rain.',
    false,
    'വേരുകളുടെ പിടി നഷ്ടപ്പെട്ടാൽ മണ്ണ് ഒഴുകിപ്പോകാം.|Roots hold soil in place.',
  ],
  [
    'വീണ ഇലകൾ അഴുകി മണ്ണിൽ ചേരാം.|Fallen leaves can decay and become part of soil.',
    true,
    'സൂക്ഷ്മജീവികൾ ഇലകൾ അഴുകാൻ സഹായിക്കുന്നു.|Microorganisms help break leaves down.',
  ],
  [
    'പ്ലാസ്റ്റിക് കത്തിച്ചാൽ വായു ശുദ്ധമാകും.|Burning plastic cleans the air.',
    false,
    'പുകയിലെ ദോഷകരമായ വസ്തുക്കൾ വായു മലിനമാക്കും.|Harmful substances in smoke pollute the air.',
  ],
  [
    'തെളിഞ്ഞ വെള്ളത്തിൽ പോലും കണ്ണിൽ കാണാത്ത മാലിന്യം ഉണ്ടാകാം.|Even clear water can contain unseen pollutants.',
    true,
    'ചില മാലിന്യങ്ങൾ വെള്ളത്തിൽ അലിഞ്ഞിരിക്കും.|Some pollutants dissolve in water.',
  ],
  [
    'കനത്ത മഴയിൽ പുഴ കരകവിഞ്ഞൊഴുകുന്നത് വരൾച്ചയാണ്.|A river overflowing after heavy rain is a drought.',
    false,
    'കരകവിഞ്ഞ വെള്ളം കരയിൽ പരക്കുന്നത് വെള്ളപ്പൊക്കമാണ്.|Water spreading over dry land is a flood.',
  ],
  [
    'പഴത്തൊലിയും പഴയ ബാറ്ററിയും ഒരുമിച്ച് കമ്പോസ്റ്റാക്കാം.|Fruit peels and old batteries can be composted together.',
    false,
    'ബാറ്ററികൾ വേർതിരിച്ച് ശേഖരിക്കണം.|Batteries need separate collection.',
  ],
  [
    'ഒരേ കുളം പല ദിവസങ്ങളിൽ നിരീക്ഷിച്ചാൽ മാറ്റങ്ങൾ കണ്ടെത്താം.|Visiting the same pond on different days can reveal changes.',
    true,
    'തീയതി ചേർത്ത കുറിപ്പുകൾ താരതമ്യം ചെയ്യാം.|Compare notes from different dates.',
  ],
];
const gaps = {
  2: [
    'വല നെയ്യുന്നത് [ചിലന്തി]. മരക്കൊമ്പിൽ വാൽ ഉയർത്തി ഓടുന്നത് [അണ്ണാൻ].|A [spider] spins a web. A [squirrel] runs along a branch with its bushy tail up.',
    'ഞാവൽ|tree',
  ],
  3: [
    '“ജൂൺ അഞ്ച്” എന്നത് [തീയതി]. “സ്കൂൾമുറ്റം” എന്നത് [സ്ഥലം].|In our notes, 5 June is the [date]. The schoolyard is the [site].',
    'ചലനം|movement',
  ],
  5: [
    'ചെളിയിൽ ഉറയ്ക്കുന്നത് ആമ്പലിന്റെ [വേര്]. വെള്ളത്തിനു മുകളിൽ പരന്നു കിടക്കുന്നത് [ഇല].|A water lily has a [root] in the mud and a [leaf] floating on the water.',
    'മുള്ള്|spine',
  ],
  7: [
    'ഒട്ടകത്തിന്റെ കണ്ണിന് മണലിൽനിന്ന് സംരക്ഷണം നൽകുന്നത് [കൺപീലികൾ]. മണലിൽ നടക്കാൻ സഹായിക്കുന്നത് [വീതിയുള്ള പാദങ്ങൾ].|A camel keeps sand out of its eyes with [long eyelashes]. It walks on sand with [wide feet].',
    'പൂഞ്ഞ|a hump',
  ],
  9: [
    'മണ്ണിനടിയിൽ തുരങ്കം ഉണ്ടാക്കുന്നത് [മണ്ണിര]. ചിറകുള്ള സസ്തനിയാണ് [വവ്വാൽ].|An [earthworm] tunnels through soil. A [bat] is a mammal with wings.',
    'തവള|frog',
  ],
  11: [
    'നെൽച്ചെടി വളരുന്നിടം [വയൽ]. ഉപ്പുവെള്ളം നിറഞ്ഞ വിശാലമായ ആവാസം [കടൽ].|Rice grows in a [paddy field]. A vast saltwater habitat is the [sea].',
    'വനം|forest',
  ],
  13: [
    'പുല്ലു തിന്നുന്നത് [പുൽച്ചാടി]. ആ പ്രാണിയെ തിന്നുന്നത് [തവള].|A [grasshopper] eats grass. A [frog] eats that insect.',
    'സൂര്യൻ|sun',
  ],
  15: [
    'വീണ ഇലകൾ അഴുകിയാൽ [കമ്പോസ്റ്റ്] ഉണ്ടാക്കാം. അതിൽനിന്ന് [പ്ലാസ്റ്റിക്] കവറുകൾ മാറ്റണം.|Remove [plastic] bags from fallen leaves. The leaves can rot to make [compost].',
    'മണ്ണിര|earthworm',
  ],
  18: [
    'ഏറെ നാൾ മഴ കിട്ടിയില്ലെങ്കിൽ [വരൾച്ച] ഉണ്ടാകാം. പുഴ കരകവിഞ്ഞാൽ [വെള്ളപ്പൊക്കം] ഉണ്ടാകാം.|Months without rain may cause a [drought]. An overflowing river may cause a [flood].',
    'ഭൂകമ്പം|earthquake',
  ],
  20: [
    'വീടുകളിൽ പോയി വിവരങ്ങൾ ചോദിച്ചറിഞ്ഞത് [അഭിമുഖം] വഴി. ഉത്തരങ്ങൾ വരിയിലും നിരയിലും ചേർത്ത് തയ്യാറാക്കിയത് [പട്ടിക].|We asked questions in an [interview]. We put the answers in rows and columns in a [table].',
    'നിഗമനം|conclusion',
  ],
};

export const evs = readingUnit(
  'evs',
  'ജീവികളും ചുറ്റുപാടും|Living Things and Their Surroundings',
  lessons,
  checks,
  gaps
);
