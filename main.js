const bibleData = [
    {
        day: 1,
        date: "January 1",
        word: "Faith",
        verse: "Now faith is confidence in what we hope for and assurance about what we do not see.",
        reference: "Hebrews 11:1",
        reflection: "Faith is the foundation of our relationship with God. It's not blind belief, but confident trust in God's character and promises. Today, reflect on how faith has sustained you and commit to trusting God even when you cannot see the path ahead."
    },
    {
        day: 2,
        date: "January 2",
        word: "Hope",
        verse: "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",
        reference: "Romans 15:13",
        reflection: "Hope is not wishful thinking but an anchor for our souls. It's grounded in God's faithfulness and promises. Let this hope transform your perspective today, knowing that God is working all things for your good."
    },
    {
        day: 3,
        date: "January 3",
        word: "Love",
        verse: "And now these three remain: faith, hope and love. But the greatest of these is love.",
        reference: "1 Corinthians 13:13",
        reflection: "Love is the supreme virtue that outlasts all others. God's love for us is unconditional and sacrificial. Today, let God's love flow through you to others, showing kindness, patience, and compassion in all your interactions."
    },
    {
        day: 4,
        date: "January 4",
        word: "Peace",
        verse: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",
        reference: "John 14:27",
        reflection: "Christ's peace is different from what the world offers. It's a deep, abiding calm that transcends circumstances. In the midst of life's storms, remember that Jesus offers you His perfect peace."
    },
    {
        day: 5,
        date: "January 5",
        word: "Joy",
        verse: "The joy of the Lord is your strength.",
        reference: "Nehemiah 8:10",
        reflection: "True joy isn't dependent on our circumstances but flows from our relationship with God. This joy gives us strength to face challenges and persevere. Choose joy today, knowing that God is with you."
    },
    {
        day: 6,
        date: "January 6",
        word: "Grace",
        verse: "For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God.",
        reference: "Ephesians 2:8",
        reflection: "Grace is God's unmerited favor toward us. We cannot earn it; we can only receive it with gratitude. Today, extend the same grace to others that God has freely given to you."
    },
    {
        day: 7,
        date: "January 7",
        word: "Mercy",
        verse: "The Lord is compassionate and merciful, slow to get angry and filled with unfailing love.",
        reference: "Psalm 103:8",
        reflection: "God's mercy is new every morning. No matter what you've done, His compassion never fails. Receive His mercy today and let it soften your heart toward others who need forgiveness."
    },
    {
        day: 8,
        date: "January 8",
        word: "Strength",
        verse: "I can do all this through him who gives me strength.",
        reference: "Philippians 4:13",
        reflection: "Our strength comes not from ourselves but from Christ who empowers us. When you feel weak, remember that God's strength is made perfect in your weakness. Lean on Him today."
    },
    {
        day: 9,
        date: "January 9",
        word: "Courage",
        verse: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
        reference: "Joshua 1:9",
        reflection: "Courage isn't the absence of fear but acting in faith despite it. God promises to be with you always. Face today's challenges with confidence, knowing the Creator of the universe is by your side."
    },
    {
        day: 10,
        date: "January 10",
        word: "Wisdom",
        verse: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",
        reference: "James 1:5",
        reflection: "God promises to give wisdom to those who ask. Don't rely solely on your own understanding. Seek God's wisdom in prayer, and He will guide your decisions and illuminate your path."
    }
];

for (let i = 11; i <= 365; i++) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let totalDays = 0;
    let monthIndex = 0;
    let day = 0;
    
    for (let m = 0; m < months.length; m++) {
        if (totalDays + daysInMonth[m] >= i) {
            monthIndex = m;
            day = i - totalDays;
            break;
        }
        totalDays += daysInMonth[m];
    }
    
    const words = ['Trust', 'Patience', 'Kindness', 'Gentleness', 'Goodness', 'Faithfulness', 'Humility', 'Perseverance', 'Gratitude', 'Forgiveness', 'Compassion', 'Understanding', 'Worship', 'Prayer', 'Praise', 'Sacrifice', 'Obedience', 'Service', 'Glory', 'Salvation'];
    const verses = [
        { text: "Trust in the Lord with all your heart and lean not on your own understanding.", ref: "Proverbs 3:5" },
        { text: "The Lord is good to those whose hope is in him, to the one who seeks him.", ref: "Lamentations 3:25" },
        { text: "Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you.", ref: "Ephesians 4:32" },
        { text: "Let your gentleness be evident to all. The Lord is near.", ref: "Philippians 4:5" },
        { text: "The Lord is my shepherd, I lack nothing.", ref: "Psalm 23:1" },
        { text: "This is the day the Lord has made; let us rejoice and be glad in it.", ref: "Psalm 118:24" },
        { text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.", ref: "Philippians 4:6" },
        { text: "Cast all your anxiety on him because he cares for you.", ref: "1 Peter 5:7" },
        { text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.", ref: "John 3:16" },
        { text: "I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world.", ref: "John 16:33" }
    ];
    
    const word = words[(i - 1) % words.length];
    const verseData = verses[(i - 1) % verses.length];
    
    bibleData.push({
        day: i,
        date: `${months[monthIndex]} ${day}`,
        word: word,
        verse: verseData.text,
        reference: verseData.ref,
        reflection: `Reflect on ${word.toLowerCase()} today. God calls us to embody this virtue in our daily walk with Him. Let His Spirit guide you as you seek to grow in this area of your spiritual life.`
    });
}

let currentDayIndex = 0;
const today = new Date();
const startOfYear = new Date(today.getFullYear(), 0, 1);
const dayOfYear = Math.floor((today - startOfYear) / (1000 * 60 * 60 * 24)) + 1;
currentDayIndex = Math.min(dayOfYear - 1, 364);

const elements = {
    dateDisplay: document.getElementById('dateDisplay'),
    dailyWord: document.getElementById('dailyWord'),
    verseText: document.getElementById('verseText'),
    verseReference: document.getElementById('verseReference'),
    reflectionText: document.getElementById('reflectionText'),
    playBtn: document.getElementById('playBtn'),
    audioPlayer: document.getElementById('audioPlayer'),
    progressBar: document.getElementById('progressBar'),
    audioTime: document.getElementById('audioTime'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    mainCard: document.getElementById('mainCard')
};

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    const data = bibleData[currentDayIndex];
    
    elements.dateDisplay.textContent = `Day ${data.day} - ${data.date}`;
    
    animateElement(elements.dailyWord, data.word);
    animateElement(elements.verseText, data.verse, 100);
    animateElement(elements.verseReference, data.reference, 200);
    animateElement(elements.reflectionText, data.reflection, 300);
    
    elements.audioPlayer.src = `audio/day_${data.day}.mp3`;
    elements.progressBar.style.width = '0%';
    elements.audioTime.textContent = '0:00';
    
    const playIcon = elements.playBtn.querySelector('.play-icon');
    const pauseIcon = elements.playBtn.querySelector('.pause-icon');
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    
    add3DEffect();
}

function animateElement(element, text, delay = 0) {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        element.textContent = text;
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }, delay);
}

function add3DEffect() {
    const card = elements.mainCard;
    
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * 5;
        const rotateY = ((x - centerX) / centerX) * 5;
        
        card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
}

elements.playBtn.addEventListener('click', () => {
    const audio = elements.audioPlayer;
    const playIcon = elements.playBtn.querySelector('.play-icon');
    const pauseIcon = elements.playBtn.querySelector('.pause-icon');
    
    if (audio.paused) {
        audio.play().catch(err => {
            console.log('Audio play failed:', err);
        });
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
    } else {
        audio.pause();
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
    }
});

elements.audioPlayer.addEventListener('timeupdate', () => {
    const audio = elements.audioPlayer;
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        elements.progressBar.style.width = `${progress}%`;
        elements.audioTime.textContent = formatTime(audio.currentTime);
    }
});

elements.audioPlayer.addEventListener('ended', () => {
    const playIcon = elements.playBtn.querySelector('.play-icon');
    const pauseIcon = elements.playBtn.querySelector('.pause-icon');
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    elements.progressBar.style.width = '0%';
});

document.querySelector('.audio-progress').addEventListener('click', (e) => {
    const audio = elements.audioPlayer;
    const progressBar = e.currentTarget;
    const clickX = e.offsetX;
    const width = progressBar.offsetWidth;
    const percentage = clickX / width;
    
    if (audio.duration) {
        audio.currentTime = audio.duration * percentage;
    }
});

elements.prevBtn.addEventListener('click', () => {
    if (currentDayIndex > 0) {
        currentDayIndex--;
        updateDisplay();
    }
});

elements.nextBtn.addEventListener('click', () => {
    if (currentDayIndex < bibleData.length - 1) {
        currentDayIndex++;
        updateDisplay();
    }
});

updateDisplay();