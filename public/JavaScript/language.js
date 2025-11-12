// 定義多語言內容
const textContent = {
    'zh-TW': {
        links: ['主頁面', 'CTM藝術區', '原創作品', '其他?'],
        galleryTitle: '內容',
        aboutTitle: '關於我',
        aboutText: 'Minecraft 狂熱的 CTM 地圖的粉絲，喜愛 CTM 世界的創造力，並希望為 CTM 社區做些事吧？',
        contactTitle: '聯繫我',
        contactText: '歡迎聯繫我，即使我真的不太了解製作地圖的任何事情。我仍然想為 CTM 做出貢獻。',
        navbarText: ['內容','關於我','聯繫我'],
        commentText: '零嘴留言區',
        commentButtonText: '留言',
        languageOptions: ['English', '中文', '日本語']
    },
    'en': {
        links: ['Home', 'CTM_Art', 'Original', 'Other?'],
        galleryTitle: 'Content',
        aboutTitle: 'About me',
        aboutText: 'The fan of Minecraft Huge CTM map player, be fond of the creativity of CTM world and want to do something to CTM community?! I guess.',
        contactTitle: 'Connect me',
        contactText: "Welcome to Connect me, even I'm not really understand anything making a map. I will still want to give CTM a contribution.",
        navbarText: ['content','about me','contact'],
        commentText: "Snacks' comments area",
        commentButtomText: 'Comment',
        languageOptions: ['English', '中文', '日本語']
    },
    'jp': {
        links: ['ホーム', 'CTMアート', 'オリジナル', 'その他?'],
        galleryTitle: 'コンテンツ',
        aboutTitle: '私について',
        aboutText: 'Minecraftの巨大なCTMマップのファンであり、CTMの世界の創造性が好きで、CTMコミュニティに何かをしたいと思っています！多分。',
        contactTitle: '連絡先',
        contactText: '私に連絡してください。地図作成についてあまり理解していなくても、CTMに貢献したいと思います。',
        navbarText: ['コンテンツ','私について','連絡先'],
        commentText: 'お菓子のコメント エリア',
        commentButtonText: 'コメント',
        languageOptions: ['English', '中文', '日本語']
    }
};

// 更新頁面內容的函式
function updateContent(lang) {
    const content = textContent[lang];

    // 更新 .URLs a 的文字
    const mainLinks = document.querySelectorAll('.URLs a');
    mainLinks.forEach((link, index) => {
        link.textContent = content.links[index];
    });

    // 更新 .mobile-urls a 的文字
    const mobileLinks = document.querySelectorAll('.mobile-urls a');
    mobileLinks.forEach((link, index) => {
        link.textContent = content.links[index];
    });

    // 更新 .nav-links a 的文字
    const navbarlinks = document.querySelectorAll('.nav-links a');
    navbarlinks.forEach((navbarlink, index) => {
        navbarlink.textContent = content.navbarText[index];
    });

    // 更新語言選項文字
    const languageListItems = document.querySelectorAll('.language-list li');
    languageListItems.forEach((item, index) => {
        item.textContent = content.languageOptions[index];
    });

    // 更新其他文字內容
    document.querySelector('.gallery h2').textContent = content.galleryTitle;
    document.querySelector('.about h2').textContent = content.aboutTitle;
    document.querySelector('.about p').textContent = content.aboutText;
    document.querySelector('.contact h2').textContent = content.contactTitle;
    document.querySelector('.contact p').textContent = content.contactText;
    document.querySelector('.comment h2').textContent = content.commentText;
    document.querySelector('.comment buttom').textContent = content.commentText;
}

// 語言切換按鈕邏輯
const languageToggle = document.querySelector('.language-toggle');
const toggleBtn = languageToggle.querySelector('.toggle-btn');
const languageList = languageToggle.querySelector('.language-list');

// 點擊按鈕顯示/隱藏列表
toggleBtn.addEventListener('click', () => {
    languageToggle.classList.toggle('open');
});

// 點擊列表項目切換語言
languageList.querySelectorAll('li').forEach((item) => {
    item.addEventListener('click', () => {
        const selectedLang = item.getAttribute('data-value');
        document.documentElement.lang = selectedLang;
        localStorage.setItem('selectedLanguage', selectedLang); // 儲存語言偏好

        // 更新頁面內容
        updateContent(selectedLang);

        // 隱藏列表
        languageToggle.classList.remove('open');
    });
});

// 頁面載入時檢查並應用儲存的語言
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang) {
        document.documentElement.lang = savedLang;
        updateContent(savedLang);
    } else {
        const defaultLang = 'en';
        document.documentElement.lang = defaultLang;
        updateContent(defaultLang);
    }
});

// 點擊頁面其他區域時關閉列表
document.addEventListener('click', (e) => {
    if (!languageToggle.contains(e.target)) {
        languageToggle.classList.remove('open');
    }
});
