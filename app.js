// app.js

// ====== 1. 全局音乐控制 ======
const bgm = document.getElementById('bgm');
const musicBtn = document.getElementById('music-toggle');
let isPlaying = false;

window.toggleMusic = function () {
    if (!bgm) return;
    if (isPlaying) {
        bgm.pause();
        musicBtn.classList.remove('playing');
    } else {
        bgm.volume = 0.2;
        bgm.play();
        musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
};

// ====== 2. 视图切换逻辑 (单页应用核心) ======
let galleryRendered = false; // 标记图鉴是否已渲染

window.switchView = function (viewName) {
    // 切换页面显示状态
    document.getElementById('view-test').style.display = viewName === 'test' ? 'flex' : 'none';
    document.getElementById('view-gallery').style.display = viewName === 'gallery' ? 'flex' : 'none';

    // 切换导航栏高亮
    document.getElementById('nav-test').classList.toggle('active', viewName === 'test');
    document.getElementById('nav-gallery').classList.toggle('active', viewName === 'gallery');

    // 如果是第一次进入图鉴，则渲染图鉴卡片
    if (viewName === 'gallery' && !galleryRendered) {
        renderGallery();
        galleryRendered = true;
    }
};

// ====== 3. 测试与答题逻辑 ======
let userScores = {};
let maxPossibleScores = {}; // 新增：记录每个角色的理论最高分
let currentQuestionIndex = 0;

// 初始化分数对象
for (let key in heroines) {
    userScores[key] = 0;
    maxPossibleScores[key] = 0;
}

// 核心功能：预计算每个角色的理论最高分
function calculateMaxScores() {
    questions.forEach(q => {
        // 用于记录【当前这道题】中，每个角色能拿到的最高分
        let tempMaxForThisQuestion = {};

        q.options.forEach(option => {
            if (option.scores) {
                const pairs = option.scores.split(',');
                pairs.forEach(pair => {
                    const [hKey, scoreStr] = pair.split(':');
                    const cleanKey = hKey.trim();
                    const score = parseInt(scoreStr.trim());

                    // 如果一个角色在同一题的多个选项中出现，取她在这题能拿到的最高分
                    if (tempMaxForThisQuestion[cleanKey] === undefined) {
                        tempMaxForThisQuestion[cleanKey] = score;
                    } else {
                        tempMaxForThisQuestion[cleanKey] = Math.max(tempMaxForThisQuestion[cleanKey], score);
                    }
                });
            }
        });

        // 将这道题各角色的最高分，累加到总的理论最高分中
        for (let key in tempMaxForThisQuestion) {
            if (maxPossibleScores[key] !== undefined) {
                maxPossibleScores[key] += tempMaxForThisQuestion[key];
            }
        }
    });
}

// 在脚本加载时立刻执行预计算
calculateMaxScores();

// DOM 元素获取
const homeContainer = document.getElementById('home-container');
const mainQuizWrapper = document.getElementById('main-quiz-wrapper');
const quizContainer = document.getElementById('quiz-container');
const progressBar = document.getElementById('progress-bar');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');

window.startTest = function () {
    if (typeof bgm !== 'undefined' && !isPlaying) { window.toggleMusic(); } // 自动尝试播放音乐

    homeContainer.style.opacity = '0';
    setTimeout(() => {
        homeContainer.style.display = 'none';
        mainQuizWrapper.style.display = 'block';
        setTimeout(() => {
            mainQuizWrapper.style.opacity = '1';
            loadQuestion();
        }, 50);
    }, 500);
}

function loadQuestion() {
    progressBar.style.width = `${(currentQuestionIndex / questions.length) * 100}%`;
    quizContainer.style.opacity = 0;

    setTimeout(() => {
        const currentQ = questions[currentQuestionIndex];
        questionEl.textContent = `Q${currentQuestionIndex + 1}. ${currentQ.question}`;
        optionsEl.innerHTML = '';

        currentQ.options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option.text;
            btn.onclick = () => selectOption(option.scores);
            optionsEl.appendChild(btn);
        });
        quizContainer.style.opacity = 1;
    }, 300);
}

function selectOption(scoreString) {
    if (scoreString) {
        const pairs = scoreString.split(',');
        pairs.forEach(pair => {
            const [hKey, scoreStr] = pair.split(':');
            const cleanKey = hKey.trim();
            if (userScores[cleanKey] !== undefined) {
                userScores[cleanKey] += parseInt(scoreStr.trim());
            }
        });
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        progressBar.style.width = `100%`;
        setTimeout(showResult, 400);
    }
}

function showResult() {
    document.getElementById('progress-container').style.display = 'none';
    quizContainer.style.display = 'none';

    let highestPercentage = -1;
    let topHeroine = '';

    // 按得分率（百分比）寻找第一名
    for (let key in userScores) {
        // 容错处理：如果某个角色在题库里一次都没出现过，跳过她以免出现除以 0 的情况 (NaN)
        if (maxPossibleScores[key] === 0) continue;

        // 计算得分百分比
        let percentage = userScores[key] / maxPossibleScores[key];

        if (percentage > highestPercentage) {
            highestPercentage = percentage;
            topHeroine = key;
        } else if (percentage === highestPercentage) {
            // 【平局决胜逻辑】：如果两人的得分率一样（比如都是 100%）
            // 谁的绝对分数更高，谁赢（戏份多的角色在平局时有一点点优势）
            if (userScores[key] > userScores[topHeroine]) {
                topHeroine = key;
            }
        }
    }

    // 极端情况容错保底（万一用户全部选了没有任何分数的选项）
    if (!topHeroine) {
        topHeroine = Object.keys(heroines)[0];
    }

    const finalResult = heroines[topHeroine];
    document.getElementById('result-img').src = finalResult.image;
    document.getElementById('result-name').textContent = finalResult.name;
    document.getElementById('result-desc').textContent = finalResult.desc;

    const resultContainer = document.getElementById('result-container');
    resultContainer.style.display = 'block';
    setTimeout(() => resultContainer.style.opacity = 1, 50);
}

// ====== 4. 生成带宣传语的截图 ======
window.generateShareImage = function () {
    const captureArea = document.getElementById('capture-area');
    const shareBtn = document.getElementById('share-btn');

    const originalText = shareBtn.textContent;
    shareBtn.textContent = "正在绘制奇迹...";
    shareBtn.disabled = true;

    // 🌟 【核心操作】：在截图前，临时往底部塞入一个“宣传水印框”
    const watermark = document.createElement('div');
    watermark.id = 'temp-watermark';
    watermark.innerHTML = `
        <div style="margin-top: 20px; padding-top: 15px; border-top: 2px dashed #b2bec3; text-align: center; color: #2d3436; font-size: 14px; font-weight: bold; background: rgba(255,255,255,0.5); padding-bottom: 10px; border-radius: 8px;">
            <p style="margin: 0; color: #ff7675;">🌟 寻找属于你的Key社奇迹！</p>
            <p style="margin: 5px 0 0 0; color: #636e72;">访问测试网址 👉 <b>https://hygeoicefairy.github.io/KeyWaifuTest/</b></p>
        </div>
    `;
    captureArea.appendChild(watermark); // 塞进页面

    // 开始截图
    html2canvas(captureArea, {
        useCORS: true,
        scale: 2,
        backgroundColor: "#e0f7fa"
    }).then(canvas => {
        let imageURL = canvas.toDataURL("image/png");

        let link = document.createElement("a");
        link.href = imageURL;
        link.download = "命中注定的Key社女主角.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // 🌟 【打扫战场】：截图完成后，把宣传水印悄悄删掉
        captureArea.removeChild(watermark);

        shareBtn.textContent = "✅ 已保存图片";
        setTimeout(() => {
            shareBtn.textContent = originalText;
            shareBtn.disabled = false;
        }, 3000);
    }).catch(err => {
        console.error("生成图片失败", err);
        alert("生成图片失败，请检查网络~");
        captureArea.removeChild(watermark); // 失败了也要删掉水印
        shareBtn.textContent = originalText;
        shareBtn.disabled = false;
    });
}

// ====== 5. 图鉴渲染逻辑 ======
function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = ''; // 清空以防重复渲染
    for (let key in heroines) {
        const char = heroines[key];
        const card = document.createElement('div');
        card.className = 'char-card';
        card.innerHTML = `
            <img src="${char.image}" alt="${char.name}" class="char-img" crossorigin="anonymous">
            <div class="char-info">
                <h3 class="char-name">${char.name}</h3>
                <span class="char-game">${char.game}</span>
                <p class="char-desc">${char.desc}</p>
            </div>
        `;
        galleryGrid.appendChild(card);
    }
}