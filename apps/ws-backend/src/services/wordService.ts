
const easyWords = [
    "apple", "ball", "cat", "dog", "egg", "fish", "goat", "hat", "ice", "jar",
    "kite", "lion", "moon", "nose", "owl", "pen", "queen", "rat", "sun", "tree",
    "umbrella", "van", "watch", "x-ray", "yoyo", "zebra", "ant", "bear", "car", "duck",
    "eye", "frog", "grape", "house", "igloo", "jelly", "key", "lamp", "mouse", "nest",
    "orange", "pig", "quilt", "ring", "snake", "table", "vase", "whale", "xylophone", "yak",
    "zero", "arm", "bed", "cow", "door", "ear", "fan", "glass", "hand", "ink",
    "jug", "king", "leaf", "man", "net", "ocean", "pencil", "rain", "star", "train",
    "unicorn", "violin", "water", "box", "yacht", "zoo", "bag", "cup", "desk", "fan",
    "gate", "hill", "iron", "jeep", "knee", "leg", "map", "nail", "ox", "pan",
    "rose", "ship", "top", "urn", "vest", "wall", "yarn", "zip", "bat", "cap",
    "drum", "flag", "gift", "horn", "insect", "jet", "kiwi", "log", "mug", "nut",
    "onion", "pot", "rug", "shoe", "tap", "up", "worm", "axe", "bell", "cake",
    "doll", "elbow", "fork", "gold", "hair", "island", "jam", "kite", "lemon", "milk",
    "neck", "oil", "pear", "quiet", "rope", "sock", "tent", "uncle", "view", "wing",
    "arch", "book", "comb", "dust", "engine", "fire", "girl", "hook", "idea", "joke",
    "knot", "lock", "mask", "note", "oven", "park", "quiz", "rock", "soap", "toy",
    "unit", "voice", "wolf", "army", "baby", "chin", "drop", "exit", "farm", "glue",
    "hole", "inch", "jump", "kick", "line", "mole", "name", "open", "page", "quit",
    "road", "seed", "team", "user", "vote", "walk", "year", "zone", "bird", "corn",
    "date", "edge", "face", "game", "head", "item", "join", "keep", "love", "make",
    "news", "over", "pain", "quick", "race", "safe", "tail", "use", "visit", "wait",
    "yard", "zoom", "bath", "card", "dirt", "east", "fear", "gear", "heat", "jazz",
    "kiss", "lake", "meal", "near", "only", "path", "rest", "sand", "tank", "vein",
    "wash", "zinc", "boat", "coat", "deer", "food", "good", "high", "jade", "kelp",
    "lime", "meat", "noon", "park", "room", "salt", "tool", "vent", "wood", "zone"
];

const mediumWords = [
    "airplane", "bicycle", "camera", "dolphin", "elephant", "flower", "guitar", "hammer", "island", "jacket",
    "kangaroo", "ladder", "mountain", "notebook", "octopus", "penguin", "question", "rainbow", "spider", "telephone",
    "umbrella", "volcano", "window", "xylophone", "yogurt", "zipper", "anchor", "balloon", "cactus", "diamond",
    "engine", "feather", "giraffe", "helmet", "insect", "jungle", "kitchen", "lemon", "magnet", "needle",
    "ostrich", "pillow", "quicksand", "robot", "sandwich", "ticket", "uniform", "vacuum", "whistle", "yellow",
    "zombie", "alarm", "bridge", "castle", "doctor", "eagle", "forest", "garden", "honey", "igloo",
    "jellyfish", "knight", "library", "monkey", "napkin", "ocean", "parrot", "queen", "rocket", "snowman",
    "turtle", "unicorn", "vampire", "witch", "x-ray", "yacht", "zebra", "alien", "bottle", "clown",
    "dragon", "earth", "fence", "ghost", "hippo", "ice cream", "juice", "koala", "lighthouse", "mushroom",
    "necklace", "onion", "pirate", "quilt", "radio", "scarecrow", "tiger", "ufo", "violin", "wizard",
    "acorn", "basket", "candle", "desert", "envelope", "fossil", "grapes", "hamster", "iron", "jeans",
    "key", "leaf", "mirror", "nurse", "owl", "pumpkin", "quarter", "rabbit", "snail", "tomato",
    "umbrella", "vase", "wheel", "xylophone", "yo-yo", "zipper", "angel", "bread", "cheese", "donut",
    "eraser", "fairy", "glasses", "heart", "island", "joker", "kite", "lamp", "mouse", "nose",
    "orange", "pencil", "queen", "rain", "star", "tree", "unicorn", "van", "watch", "x-ray",
    "yacht", "zebra", "apple", "ball", "cat", "dog", "egg", "fish", "goat", "hat",
    "ice", "jar", "kangaroo", "lion", "moon", "nest", "octopus", "pig", "quilt", "ring",
    "snake", "table", "umbrella", "violin", "whale", "xylophone", "yak", "zebra", "ant", "bear",
    "car", "duck", "eye", "frog", "grape", "house", "igloo", "jelly", "key", "lamp",
    "mouse", "nest", "orange", "pig", "quilt", "ring", "snake", "table", "vase", "whale",
    "xylophone", "yak", "zero", "arm", "bed", "cow", "door", "ear", "fan", "glass",
    "hand", "ink", "jug", "king", "leaf", "man", "net", "ocean", "pencil", "rain",
    "star", "train", "unicorn", "violin", "water", "box", "yacht", "zoo", "bag", "cup"
];

const hardWords = [
    "abstract", "bacteria", "calendar", "democracy", "eclipse", "factory", "galaxy", "habitat", "identity", "jazz",
    "kaleidoscope", "labyrinth", "machine", "nebula", "oasis", "paradox", "quantum", "radiation", "satellite", "telescope",
    "universe", "vaccine", "waffle", "xenophobia", "yearning", "zenith", "algorithm", "bandwidth", "capacitor", "database",
    "electricity", "feedback", "gravity", "hologram", "internet", "junction", "kilobyte", "laser", "microchip", "network",
    "orbit", "pixel", "quota", "robotics", "software", "transistor", "uranium", "virtual", "wireless", "xml",
    "yield", "zodiac", "acoustic", "blueprint", "catalyst", "diffraction", "entropy", "frequency", "gradient", "harmonic",
    "impulse", "joule", "kinetic", "lumens", "momentum", "neutron", "oscillation", "photon", "quark", "resonance",
    "spectrum", "thermal", "ultraviolet", "velocity", "wavelength", "xenon", "yottabyte", "zephyr", "allegory", "ballad",
    "comedy", "drama", "epic", "fable", "genre", "haiku", "irony", "journal", "keystone", "limerick",
    "metaphor", "novel", "ode", "parody", "quatrain", "rhetoric", "satire", "tragedy", "utopia", "verse",
    "wit", "xenolith", "yarn", "zeitgeist", "anarchy", "bureaucracy", "capitalism", "dictatorship", "economy", "fascism",
    "government", "hierarchy", "ideology", "justice", "kingdom", "liberty", "monarchy", "nation", "oligarchy", "politics",
    "quorum", "republic", "socialism", "tyranny", "union", "vote", "welfare", "xenophile", "youth", "zone",
    "anatomy", "biology", "chemistry", "diagnosis", "ecology", "fossil", "genetics", "hypothesis", "immunity", "joint",
    "kidney", "liver", "muscle", "neuron", "organ", "pathology", "quantum", "respiration", "skeleton", "tissue",
    "ulcer", "virus", "white", "x-chromosome", "yeast", "zygote", "algebra", "calculus", "decimal", "equation",
    "fraction", "geometry", "hypotenuse", "integer", "joule", "kilometer", "logarithm", "matrix", "number", "obtuse",
    "pi", "quotient", "radius", "sum", "tangent", "unit", "variable", "width", "x-axis", "y-axis",
    "zero", "altitude", "barometer", "climate", "drought", "equator", "fog", "glacier", "humidity", "isobar",
    "jet stream", "kelvin", "latitude", "monsoon", "nimbus", "ozone", "precipitation", "quake", "rain", "storm",
    "tornado", "uv", "volcano", "wind", "xenon", "year", "zone", "architect", "builder", "carpenter"
];

export const getRandomWord = (difficulty: 'easy' | 'medium' | 'hard'): string => {
    let wordList: string[];

    switch (difficulty) {
        case 'easy':
            wordList = easyWords;
            break;
        case 'medium':
            wordList = mediumWords;
            break;
        case 'hard':
            wordList = hardWords;
            break;
        default:
            wordList = easyWords; 
            break;
    }

    const randomIndex = Math.floor(Math.random() * wordList.length);
    return wordList[randomIndex]!;
};
