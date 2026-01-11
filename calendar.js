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

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
let currentMonth = 0;

const elements = {
    calendarGrid: document.getElementById('calendarGrid'),
    currentMonthDisplay: document.getElementById('currentMonth'),
    prevMonthBtn: document.getElementById('prevMonth'),
    nextMonthBtn: document.getElementById('nextMonth'),
    modal: document.getElementById('dayModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalClose: document.getElementById('modalClose'),
    modalDate: document.getElementById('modalDate'),
    modalWord: document.getElementById('modalWord'),
    modalVerse: document.getElementById('modalVerse'),
    modalReference: document.getElementById('modalReference'),
    modalReflection: document.getElementById('modalReflection'),
    modalPlayBtn: document.getElementById('modalPlayBtn'),
    modalAudioPlayer: document.getElementById('modalAudioPlayer'),
    modalProgressBar: document.getElementById('modalProgressBar'),
    modalAudioTime: document.getElementById('modalAudioTime')
};

function getDaysInMonth(month) {
    const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return daysInMonth[month];
}

function getStartDayForMonth(month) {
    let totalDays = 0;
    for (let i = 0; i < month; i++) {
        totalDays += getDaysInMonth(i);
    }
    return totalDays;
}

function renderCalendar() {
    elements.calendarGrid.innerHTML = '';
    elements.currentMonthDisplay.textContent = months[currentMonth];
    
    const daysInCurrentMonth = getDaysInMonth(currentMonth);
    const startDay = getStartDayForMonth(currentMonth);
    
    for (let day = 1; day <= daysInCurrentMonth; day++) {
        const dayIndex = startDay + day - 1;
        const data = bibleData[dayIndex];
        
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        dayCard.innerHTML = `
            <div class="day-number">${day}</div>
            <div class="day-date">${data.date}</div>
            <div class="day-word">${data.word}</div>
        `;
        
        dayCard.addEventListener('click', () => openModal(dayIndex));
        
        dayCard.style.opacity = '0';
        dayCard.style.transform = 'translateY(20px)';
        
        elements.calendarGrid.appendChild(dayCard);
        
        setTimeout(() => {
            dayCard.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            dayCard.style.opacity = '1';
            dayCard.style.transform = 'translateY(0)';
        }, day * 20);
    }
}

function openModal(dayIndex) {
    const data = bibleData[dayIndex];
    
    elements.modalDate.textContent = `Day ${data.day} - ${data.date}`;
    elements.modalWord.textContent = data.word;
    elements.modalVerse.textContent = data.verse;
    elements.modalReference.textContent = data.reference;
    elements.modalReflection.textContent = data.reflection;
    
    elements.modalAudioPlayer.src = `audio/day_${data.day}.mp3`;
    elements.modalProgressBar.style.width = '0%';
    elements.modalAudioTime.textContent = '0:00';
    
    const playIcon = elements.modalPlayBtn.querySelector('.play-icon');
    const pauseIcon = elements.modalPlayBtn.querySelector('.pause-icon');
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    
    elements.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    elements.modal.classList.add('hidden');
    document.body.style.overflow = '';
    
    const audio = elements.modalAudioPlayer;
    audio.pause();
    audio.currentTime = 0;
    
    const playIcon = elements.modalPlayBtn.querySelector('.play-icon');
    const pauseIcon = elements.modalPlayBtn.querySelector('.pause-icon');
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

elements.prevMonthBtn.addEventListener('click', () => {
    if (currentMonth > 0) {
        currentMonth--;
        renderCalendar();
    }
});

elements.nextMonthBtn.addEventListener('click', () => {
    if (currentMonth < 11) {
        currentMonth++;
        renderCalendar();
    }
});

elements.modalClose.addEventListener('click', closeModal);
elements.modalOverlay.addEventListener('click', closeModal);

elements.modalPlayBtn.addEventListener('click', () => {
    const audio = elements.modalAudioPlayer;
    const playIcon = elements.modalPlayBtn.querySelector('.play-icon');
    const pauseIcon = elements.modalPlayBtn.querySelector('.pause-icon');
    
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

elements.modalAudioPlayer.addEventListener('timeupdate', () => {
    const audio = elements.modalAudioPlayer;
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        elements.modalProgressBar.style.width = `${progress}%`;
        elements.modalAudioTime.textContent = formatTime(audio.currentTime);
    }
});

elements.modalAudioPlayer.addEventListener('ended', () => {
    const playIcon = elements.modalPlayBtn.querySelector('.play-icon');
    const pauseIcon = elements.modalPlayBtn.querySelector('.pause-icon');
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    elements.modalProgressBar.style.width = '0%';
});

document.querySelector('.modal-content .audio-progress').addEventListener('click', (e) => {
    const audio = elements.modalAudioPlayer;
    const progressBar = e.currentTarget;
    const clickX = e.offsetX;
    const width = progressBar.offsetWidth;
    const percentage = clickX / width;
    
    if (audio.duration) {
        audio.currentTime = audio.duration * percentage;
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !elements.modal.classList.contains('hidden')) {
        closeModal();
    }
});

renderCalendar();