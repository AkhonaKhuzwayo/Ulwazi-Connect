import { LibraryItem, Clan, Elder, Product, GuidedJourney } from '../types';

export const initialLibraryItems: LibraryItem[] = [
  {
    id: 'marriage-lobola',
    category: 'Marriage & Relationships',
    title: 'Lobola Negotiations Protocol',
    subtitle: 'The sacred family uniting agreement process',
    content: `Lobola is a traditional Zulu practice where the groom's family approaches the bride's family to request her hand in marriage, negotiating a bride price (usually measured in cattle, though modern negotiations use cash values). It is not a commercial sale of the bride, but rather a bonding of two families and a sign of respect and commitment from the groom.

The process begins with the groom's family draft letter of intent. Once accepted, a date is set for negotiations. On the day, the groom's delegation (Abakhongi) arrives at the bride's residence. There are highly structured protocols: they do not enter directly; they must wait outside and call out (Ukhukhonza) until invited in. 

Various traditional fees are paid during negotiations, starting with Imvulamlomo ("mouth-opener"), a token payment to allow negotiations to begin. The negotiations are carried out solely between the elders of both families; the bride and groom themselves are usually not present in the negotiation room. Once the number of cattle (traditionally 11 cows) or their cash equivalent is settled, celebrations begin, symbolizing the formal agreement between the two lineages.`,
    significance: 'Provides legal, spiritual, and communal legitimacy to the marriage, uniting two distinct ancestry pools under a covenant of mutual respect.',
    regionalNotes: 'While 11 cows is standard in KwaZulu-Natal, some families reduce this for young couples or adjust the cash equivalent value depending on family requirements.',
    relatedIds: ['marriage-umembeso', 'marriage-umabo'],
    guidelines: [
      "Groom's family must formalize their intention with a respectfully written letter.",
      "Only designated older family representatives (Abakhongi) may conduct the negotiations.",
      "The groom and bride must remain in a separate area, not interfering directly with the negotiations.",
      "Proper fees (mouth-opener, entry fee) must be presented in the exact traditional order."
    ],
    preparations: [
      "Form an elder advisory delegation composed of maternal and paternal uncles.",
      "Draft the letter of intent carrying family surname details and proposed booking dates.",
      "Accumulate cash equivalent values or coordinate physical cattle transport.",
      "Prepare gifts/presents for the bride's mother (Mkhulu/Gogo) and father."
    ],
    clothingItems: [
      {
        name: 'Traditional Zulu Bridal Beadwork Collar (Umqhele)',
        productId: 'prod-bead-collar',
        priceText: 'R850',
        imageUrl: 'https://images.unsplash.com/photo-1576016770956-debb63d900ad?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'marriage-umembeso',
    category: 'Marriage & Relationships',
    title: 'Umembeso Ceremony Guide',
    subtitle: 'The welcoming of the groom’s family with gifts',
    content: `Umembeso is a beautiful traditional ceremony that follows successful Lobola negotiations. During Umembeso, the groom's family brings gifts designed specifically for the bride's family as a way of thanking them for raising the bride and welcoming them as in-laws.

Gifts typically include blankets (amablankethe), pinafores, traditional mats (amacansi), washing basins, Shawls, and household items for the bride's parents, grandparents, and extended family members. The bride is dressed in beautiful traditional Zulu bridal attire, often involving intricate beadwork and the traditional pleated leather skirt (isidwaba). 

The day is filled with singing, chanting clan praises (Izithakazelo), and highly competitive but joyful dancing (Ukugiya) between the two families. It marks a significant public declaration that the bride is now formally spoken for and the families are united.`,
    significance: 'Honors the parents of the bride and ensures community-wide visual recognition of the marriage union.',
    regionalNotes: 'In modern settings, Umembeso is sometimes combined with Umabo on the same weekend to reduce hosting expenses.',
    relatedIds: ['marriage-lobola', 'marriage-umabo'],
    guidelines: [
      "Welcome the groom's delegation with respectful songs and custom clan chanting.",
      "The groom's family must present gifts to each parent and close relatives sequentially.",
      "Traditional dances (Ukugiya) are performed separately but in a shared space to signify harmony.",
      "Food and traditional sorghum brew (Umqombothi) must be served to all guests."
    ],
    preparations: [
      "Purchase and package appropriate blankets, pinafores, and mats for the bride's family.",
      "Coordinate the dance routines and vocal chants representing family history.",
      "Verify the correct sizing and design of the bride's traditional custom wear."
    ],
    clothingItems: [
      {
        name: 'Authentic Zulu Pleated Leather Isidwaba Skirt',
        productId: 'prod-isidwaba',
        priceText: 'R3200',
        imageUrl: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Traditional Zulu Bridal Beadwork Collar (Umqhele)',
        productId: 'prod-bead-collar',
        priceText: 'R850',
        imageUrl: 'https://images.unsplash.com/photo-1576016770956-debb63d900ad?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'marriage-umabo',
    category: 'Marriage & Relationships',
    title: 'Umabo Wedding Ritual',
    subtitle: 'The spiritual integration into the groom’s family',
    content: `The Umabo is the final spiritual and cultural Zulu wedding ceremony. While modern couples often have a western-style church wedding, the marriage is not considered culturally complete in Zulu custom until the Umabo has been conducted.

During Umabo, the bride is officially integrated into her new husband's family and ancestral lineage. The bride's family brings gifts to the groom's family, reciprocating the Umembeso. A crucial part of the ritual involves the bride being ceremonially led into the groom's compound. 

The bride is instructed on her roles within the new family, and ancestral blessings are sought by slaughtering a beast (usually a cow or sheep) to report the marriage to the groom's ancestors (Amadlozi). The exchange of gifts includes sleeping mats (sikhumba or amacansi) which are unrolled in a specific sequence, and the bride must lie down on them to symbolize her settling into her new home.`,
    significance: 'A profound spiritual transition where the bride departs her maternal ancestors and receives protection under her husband’s ancestral clan.',
    regionalNotes: 'Strict adherence to specific entrance doors and designated paths in the groom’s homestead is observed to honor ancestral spirits.',
    relatedIds: ['marriage-lobola', 'marriage-umembeso'],
    guidelines: [
      "The bride must be formally introduced and walk through the correct kraal entry doors.",
      "A beast must be slaughtered with blessings reported to the ancestral shrine (Umsamo).",
      "Unroll traditional sleeping mats (amacansi) in the precise sequence requested by elders.",
      "Avoid running or making loud noises during the spiritual presentation phase."
    ],
    preparations: [
      "Secure traditional goats/cattle for reported slaughter and brewing components.",
      "Assemble the bride's custom apparel, specifically the married woman's red flare hat (Isicholo).",
      "Layout and clean traditional straw sleeping mats."
    ],
    clothingItems: [
      {
        name: 'Married Woman’s Red Bead Tapered Hat (Isicholo)',
        productId: 'prod-isicholo',
        priceText: 'R1250',
        imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Authentic Zulu Pleated Leather Isidwaba Skirt',
        productId: 'prod-isidwaba',
        priceText: 'R3200',
        imageUrl: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'clans-izithakazelo',
    category: 'Clan Heritage',
    title: 'The Vitality of Izithakazelo',
    subtitle: 'Understanding Zulu clan praises and ancestral roots',
    content: `In Zulu culture, every surname (Isibongo) is connected to a specific set of clan praises known as Izithakazelo. These praises are poetic histories that recite the heroic deeds, migrations, characteristics, and founding patriarchs of that specific family line.

Reciting a person's Izithakazelo is the highest form of respect and politeness. It is used when greeting someone, thanking them, asking for a favor, or performing family rituals to commune with the ancestors (kuphahla). 

Historically, knowing your Izithakazelo is crucial for verifying kinship. Traditionally, two people sharing the same surname cannot marry if they share the same clan praises, as they are considered spiritual siblings, even if there is no traceable modern biological connection.`,
    significance: 'Preserves the oral historical record of the family lineage and establishes a direct spiritual link to historical ancestors.',
    regionalNotes: 'Some surnames share similar roots but have distinct regional sub-branches, resulting in slightly differing praise formulations.',
    guidelines: [
      "Always greet someone with their respective clan praises to demonstrate profound respect.",
      "Verify shared clan histories before initiating heavy life or marriage partnerships.",
      "Perform Ukuphahla ritual inside the Umsamo circular altar while reciting these lineages."
    ],
    preparations: [
      "Interview family elders to document complete family branch surname genealogies.",
      "Learn and memorize the key ancestral markers of your own surname praises.",
      "Prepare pure traditional incense (impepho) for recitation routines."
    ],
    clothingItems: []
  },
  {
    id: 'funeral-customs',
    category: 'Funeral Customs',
    title: 'Traditional Zulu Funeral Rites',
    subtitle: 'Transitioning the spirit to the ancestral realm',
    content: `In Zulu culture, death is viewed not as an end, but as a journey transit from the physical world to the spiritual world of the ancestors (Amadlozi). Traditional funeral protocols are strictly observed to ensure the spirit rests in peace and does not wander.

When a family member passes away, there is an immediate period of mourning. In traditional households, mirrors are covered, and certain daily works cease. The body is traditionally returned to the homestead the night before the funeral for a vigil. 

A special leaf or branch from the buffalo thorn tree (Umlahlankosi) is used by a close elder to carry the deceased's spirit from the place of death (such as a hospital) back to the home, talking to the spirit throughout the journey so it does not get lost. After the burial, a strict period of mourning is observed, culminating in washing of the hands (Ukugezwa kwezandla) and, after a year, the bringing-back ceremony (Ukubuyisa) to bring the spirit home to watch over the family.`,
    significance: 'Maintains cosmic order and protects the living family by securing the peaceful transition of the deceased into an ancestral guardian.',
    regionalNotes: 'Urban communities have adapted these protocols by utilizing smaller symbolic representations of buffalo thorn branches in cars or public transit.',
    relatedIds: ['ceremonies-ukubuyisa'],
    guidelines: [
      "Cover all mirrors in the household immediately following a passing.",
      "Elders must lead the body spirit using a branch of the buffalo thorn tree (Umlahlankosi).",
      "A quiet, solemn vigil must be kept throughout the night prior to the burial.",
      "Washing of hands ceremony is mandatory for all attendees who return from the grave site."
    ],
    preparations: [
      "Obtain a fresh branch cut from the Buffalo Thorn tree.",
      "Prepare protective burning incense (Impepho) for the home vigil.",
      "Cover reflective surfaces with dark sheets."
    ],
    clothingItems: []
  },
  {
    id: 'ceremonies-ukubuyisa',
    category: 'Ceremonies',
    title: 'Ukubuyisa: The Return Ritual',
    subtitle: 'Welcoming the deceased ancestor home',
    content: `Ukubuyisa ("to bring back") is a vital ceremony performed approximately one year to two years after the burial of a family head. It is a celebratory event meant to officially end the mourning period and transition the deceased spirit from a state of wandering to a seated ancestor of the household.

A beast is slaughtered, traditional sorghum beer (Umqombothi) is brewed, and extended family and neighbors are invited. The family head leads prayers inside the sacred family circular hut (Umsamo) or designated ancestral altar, calling upon the deceased by their name and clan praises to return and take up their role as an active protector of the home.

Once completed, the heavy black mourning clothes are discarded, and the family can resume normal joyous activities and life milestones.`,
    significance: 'Restores communal balance, completes the cycle of grief, and formally installs a new spiritual guide for the living family.',
    regionalNotes: 'The type of animal slaughtered varies depending on the status of the deceased within the family hierarchy.',
    guidelines: [
      "Perform this ceremony exactly after the mourning period (one to two years).",
      "The current family head must lead the prayers at the Umsamo circular altar.",
      "Prepare specific traditional sorghum beer (Umqombothi) in ample volumes for attendees.",
      "The household must throw away their dark mourning clothes immediately after completion."
    ],
    preparations: [
      "Brew authentic sorghum beer starting one week in advance.",
      "Prepare the sacred Umsamo circle with impepho and traditional instruments.",
      "Plan the community feast menu."
    ],
    clothingItems: []
  }
];

export const initialClans: Clan[] = [
  {
    id: 'clan-ndlovu',
    name: 'Ndlovu',
    praises: [
      'Gatsheni!',
      'Boyabenyathi obubomvu obumnyama obunye ngenhla obunye ngezansi',
      'Wena owadl’ umuntu umyenga ngendaba',
      'Mina, Gatsheni, Mpofu, Magungubele, Khubazi',
      'Owafaka usiba ekhanda wathi usekhulile',
      'Zitha ezazizonda uGatsheni',
      'Mdlane kaBhele!'
    ],
    history: 'The Ndlovu clan derives its name from the elephant ("Indlovu"), symbolizing power, wisdom, and leadership. Historically, descendants of the Ndlovu clan held prominent leadership roles in military and community structures, aligning closely with the royal house during the integration of the Zulu nation.',
    origin: 'Hailing from the lush midlands and coastal regions of KwaZulu-Natal.',
    significance: 'Highly respected in the Zulu hierarchy, known for diplomatic skills and strong community organization.',
    relatedClans: ['Bhele', 'Gatsheni', 'Mpofu']
  },
  {
    id: 'clan-dlamini',
    name: 'Dlamini',
    praises: [
      'Sibalukhulu!',
      'Mlangeni, Wena weKunene!',
      'Nkosi yodaka, owathwala udaka ngesiphahla kabani?',
      'Wena owadla isikhwebu sebele emgudwini enkomeni',
      'Mthaniya kaSibiside',
      'Dlamini odla amasi ashiye isikhwebu!'
    ],
    history: 'The Dlamini clan is of ancient royal lineage, sharing origins with both the Swati royal family and major Zulu lineages. The clan history is marked by broad migrations and strategic royal marriages that consolidated leadership power across South-Eastern Africa.',
    origin: 'Originating from the northern regions of modern KwaZulu-Natal and eastern Swaziland hills.',
    significance: 'Regarded as custodians of ancient governance wisdom and standard-bearers of high judicial diplomacy.',
    relatedClans: ['Nkosi', 'Mlangeni', 'Hlubi']
  },
  {
    id: 'clan-khumalo',
    name: 'Khumalo',
    praises: [
      'Mzilikazi!',
      'Mashobane kaMangethe!',
      'Wena kaNdaba, kaSenzangakhona',
      'Mfan’ omnyama kaKati!',
      'Khumalo, Shobane, wena owadl’ indlubu zamil’ emgudwini!',
      'Wena weSilo esidubul’ egcekeni kaBulawayo!'
    ],
    history: 'Famous for the leadership of King Mzilikazi kaMashobane, the Khumalo clan played a historic and pivotal role in the expansion and migrations across Southern Africa. Mzilikazi broke away from Shaka Zulu, marching north to establish the Ndebele nation. Thus, Khumalo houses are found prominently in both South Africa and Zimbabwe.',
    origin: 'Originally from Nryandeni in northern KwaZulu-Natal, migrating northwards in the early 19th Century.',
    significance: 'Known for tactical excellence, extreme courage, and a deep-seated legacy of independent leadership.',
    relatedClans: ['Mzilikazi', 'Mashobane', 'Mthethwa']
  },
  {
    id: 'clan-zungu',
    name: 'Zungu',
    praises: [
      'Manzini!',
      'Mafu kaSondisa, Mpungose!',
      'Sengwayo, wena owasenga inkomo engenamilomo',
      'Zungu, mngani bami, bathandi bokuthula',
      'Wena kaSondisa, owasondela kude nezicishamlilo',
      'Sombandla kaNxumalo!'
    ],
    history: 'The Zungu clan has rich historical ties as trusted advisors and prime ceremonial facilitators to successive Zulu kings. They played strategic mediator roles during turbulent expansion campaigns.',
    origin: 'The valleys of the White Mfolozi River in central Zululand.',
    significance: 'Symbolizes peace-making, spiritual consultation expertise, and mediation capacity.',
    relatedClans: ['Mpungose', 'Sengwayo', 'Manzini']
  },
  {
    id: 'clan-mthembu',
    name: 'Mthembu',
    praises: [
      'Mvelase!',
      'Khuboni, Qhud’ emnyama ekhala wezizwe ezazisaba uMvelase!',
      'Wena wekunene, owasinda ekuweni kwentaba kaBulawayo',
      'Mthembu, wena kaGaza, kaSondoda',
      'Sgoloza esingesabi ngisho nezikhali!'
    ],
    history: 'The Thembu/Mthembu people represent one of the oldest iron-age traditional groupings in Southern Africa, boasting royal connections that include modern globally recognized icons like Nelson Mandela (of Thembu lineage). Known as strong crop growers and livestock specialists.',
    origin: 'Estcourt and Msinga areas surrounding the Tugela River basin.',
    significance: 'Revered for high farming knowledge, robust traditional construction, and strong community resilience.',
    relatedClans: ['Thembu', 'Mvelase', 'Sgoloza']
  }
];

export const initialElders: Elder[] = [
  {
    id: 'elder-baba-ndlovu',
    name: 'Baba Nhlanhla Ndlovu',
    title: 'Baba (Senior Cultural Advisor)',
    location: 'Msinga / Durban, KZN',
    expertise: ['Lobola Negotiations', 'Clan Genealogies', 'Ritual Protocols'],
    bio: 'Baba Nhlanhla Ndlovu has over 40 years of experience acting as an Umkhongi (lead negotiator) for over 150 families across KwaZulu-Natal. He is a retired educator with a deep passion for teaching the nuances of respectful family negotiations.',
    rating: 4.9,
    consultationCount: 247,
    avatarUrl: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'elder-gogo-dlamini',
    name: 'Gogo Nomusa Dlamini',
    title: 'Gogo (Marriage & Attire Specialist)',
    location: 'Nongoma, KZN',
    expertise: ['Umembeso Preparation', 'Traditional Zulu Attire', 'Umsamo Etiquette'],
    bio: 'Gogo Nomusa is a master beadworker and cultural historian based near the royal capital of Nongoma. She specializes in guiding young brides on the traditional practices of marital transitions, Umembeso gift arrangements, and correct beadwork symbolism.',
    rating: 5.0,
    consultationCount: 184,
    avatarUrl: 'https://images.unsplash.com/photo-1561677843-39dee7a319ca?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'elder-baba-mthembu',
    name: 'Baba Thabo Mthembu',
    title: 'Baba (Traditional Ceremony Custodian)',
    location: 'Pietermaritzburg, KZN',
    expertise: ['Ceremonial Protocols', 'Umabo Setup', 'Funeral Rites'],
    bio: 'Baba Thabo is a highly respected Msinga native who guides communities on implementing sacred ceremonies correctly in urban and rural settings. His focal specialty is ensuring transition rites (such as Ukubuyisa and Funerals) adhere to authentic Zulu standard protocols.',
    rating: 4.8,
    consultationCount: 112,
    avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const initialProducts: Product[] = [];

export const initialJourneys: GuidedJourney[] = [
  {
    id: 'journey-lobola-template',
    title: 'Zulu Lobola Journey',
    type: 'lobola',
    description: 'Step-by-step cultural roadmap to successfully navigate the engagement and negotiation phases of Zulu Lobola.',
    currentStepIndex: 0,
    startedAt: new Date().toISOString(),
    steps: [
      {
        id: 'lob-s1',
        title: 'Initial Intention & Family Council',
        description: 'Meet with your immediate family to announce marriage plans and form an Abakhongi (negotiators) delegation.',
        culturalProtocol: 'An official, formal letter must be crafted and sent by the groom\'s family to the bride\'s family requesting a date to meet. The groom himself cannot initiate this without elder representation.',
        completed: false
      },
      {
        id: 'lob-s2',
        title: 'Drafting & Sending the Request Letter',
        description: 'Formally write to the bride\'s family stating of family intentions and nominating proposed dates.',
        culturalProtocol: 'The letter should be signed by senior elders of the groom\'s family (such as uncles or father). Traditional courtesy demands sending the letter via a trusted runner or directly which must be responded to in writing.',
        completed: false
      },
      {
        id: 'lob-s3',
        title: 'Preparation of Essential Fees (Izindleko)',
        description: 'Organize specific token-fee funds representing key symbolic steps in the negotiation day.',
        culturalProtocol: 'Prepare the "Imvulamlomo" (mouth opener to allow talking), "Sgibe" (to unlock the entry), "Injula", and standard pocket tokens for the bride\'s mother and father, representing the effort of raising their daughter.',
        completed: false
      },
      {
        id: 'lob-s4',
        title: 'The Negotiation Day (Ukuvumelana)',
        description: 'The Abakhongi delegation arrives at the bride\'s compound to talk terms and tally cows.',
        culturalProtocol: 'The delegation must wait outside the gate and sing clan praises until welcomed. The negotiations take place in a private room between family elders. Once agreed, a cow may be legally designated to mark the family contract.',
        completed: false
      },
      {
        id: 'lob-s5',
        title: 'Bridging the Feast (Ukudla Kwasemva)',
        description: 'A celebration dinner hosted by the bride\'s family once agreements are written and signed.',
        culturalProtocol: 'Both extended families join together in a feast of mutual joy. Surnames, genealogies, and shared praises (Izithakazelo) are sung aloud, sealing the alliance between ancestral trees.',
        completed: false
      }
    ]
  },
  {
    id: 'journey-funeral-template',
    title: 'Zulu Funeral Protocol Journey',
    type: 'funeral',
    description: 'A step-by-step guide explaining correct cultural obligations when a family member passes away.',
    currentStepIndex: 0,
    startedAt: new Date().toISOString(),
    steps: [
      {
        id: 'fun-s1',
        title: 'Immediate Eldership Consultation',
        description: 'Alert primary family members and clan leaders to form a coordinating council.',
        culturalProtocol: 'A close relative is appointed to keep the Umsamo (ancestral sanctuary) updated. Mirrors are covered with dark sheets, and soft speaking is observed in the homestead.',
        completed: false
      },
      {
        id: 'fun-s2',
        title: 'Retrieving the Spirit (Ukuqinisekisa uMoya)',
        description: 'Perform the vital task of transporting the spirit of the deceased back to their home.',
        culturalProtocol: 'An elder travels to the place of death carrying a Buffalo Thorn branch (Umlahlankosi). They speak to the deceased\'s spirit, requesting it to climb onto the branch, and transport it home, ensuring the spirit of the deceased does not get lost on the road.',
        completed: false
      },
      {
        id: 'fun-s3',
        title: ' homestead Home Vigil (Umlindelo)',
        description: 'Host the night-prior wake at the family homestead as the body is returned.',
        culturalProtocol: 'Hymns, clan praises, and protective incense (Impepho) are burned. Designated family guardians sit beside the coffin throughout the night to ensure it is never left unattended.',
        completed: false
      },
      {
        id: 'fun-s4',
        title: 'Traditional Burial & Grave Protocols',
        description: 'Proper interment with respectful placement of items.',
        culturalProtocol: 'The grave is traditionally rounded. Seeds, specific personal effects, and protective layers are introduced. Immediate family throws the early dirt first as a final symbol of loving release.',
        completed: false
      }
    ]
  }
];
