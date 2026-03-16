const channels = [
    { id: "001", name: "الجزيرة الإخبارية", freq: "10971 V 27500" },
    { id: "002", name: "العربية", freq: "12168 V 27500" },
    { id: "003", name: "بي إن سبورت", freq: "11013 H 27500" },
    { id: "004", name: "ناشونال جيوغرافيك", freq: "11411 H 27500" },
    { id: "005", name: "قناة الكأس", freq: "11919 H 27500" },
    { id: "006", name: "MBC 1", freq: "11470 V 27500" }
];

const bootScreen = document.getElementById('boot-screen');
const infobar = document.getElementById('infobar');
const sideMenu = document.getElementById('side-menu');
const channelList = document.getElementById('channel-list');
const videoArea = document.querySelector('.video-bg');

window.onload = () => {
    setTimeout(() => {
        bootScreen.style.opacity = '0';
        setTimeout(() => bootScreen.style.display = 'none', 1000);
    }, 3000);
};

function updateClock() {
    const now = new Date();
    document.getElementById('clock').innerText = now.getHours().toString().padStart(2, '0') + ":" + 
                                               now.getMinutes().toString().padStart(2, '0') + ":" + 
                                               now.getSeconds().toString().padStart(2, '0');
}
setInterval(updateClock, 1000);

function updateSignal() {
    const base = 82;
    const current = base + Math.floor(Math.random() * 6);
    document.getElementById('sig-perc').innerText = current + "%";
    document.getElementById('sig-fill').style.width = current + "%";
}
setInterval(updateSignal, 2500);

channels.forEach(ch => {
    let li = document.createElement('li');
    li.innerText = `${ch.id}  -  ${ch.name}`;
    li.onclick = (e) => {
        e.stopPropagation();
        selectChannel(ch);
    };
    channelList.appendChild(li);
});

function selectChannel(ch) {
    document.getElementById('info-num').innerText = ch.id;
    document.getElementById('info-name').innerText = ch.name;
    document.getElementById('info-freq').innerText = ch.freq;
    
    infobar.classList.remove('hidden');
    clearTimeout(infobar.timer);
    infobar.timer = setTimeout(() => infobar.classList.add('hidden'), 5000);
    sideMenu.classList.add('hidden');
}

videoArea.onclick = () => {
    if (sideMenu.classList.contains('hidden')) {
        sideMenu.classList.remove('hidden');
    } else {
        sideMenu.classList.add('hidden');
    }
};

updateClock();
updateSignal();
