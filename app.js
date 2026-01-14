// 공공언어 바로 쓰기 - 메인 애플리케이션 로직

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // State
    let currentCategory = 'admin';
    let currentWordIndex = -1;
    let filteredWords = [];
    let quizType = 'choice';
    let quizCount = 10;
    let quizQuestions = [];
    let currentQuizIndex = 0;
    let score = 0;
    let wrongAnswers = [];

    // =====================
    // Navigation
    // =====================
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;

            // Update active nav button
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show corresponding tab
            tabContents.forEach(tab => {
                tab.classList.remove('active');
                if (tab.id === tabId) {
                    tab.classList.add('active');
                }
            });
        });
    });

    // =====================
    // Learning Section - Whitepaper Style
    // =====================
    const categoryTabs = document.querySelectorAll('.category-tab');
    const wordListContainer = document.getElementById('word-list');
    const wordDetailPanel = document.getElementById('word-detail');
    const wordFilter = document.getElementById('word-filter');

    const categoryDataMap = {
        admin: adminTerms,
        japanese: japaneseExpressions,
        foreign: foreignTerms
    };

    const categoryTitles = {
        admin: '행정용어',
        japanese: '일본어투',
        foreign: '외래어/외국어'
    };

    // Update category counts
    document.getElementById('admin-count').textContent = adminTerms.length;
    document.getElementById('japanese-count').textContent = japaneseExpressions.length;
    document.getElementById('foreign-count').textContent = foreignTerms.length;

    // Category tab switching
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.dataset.category;
            currentWordIndex = -1;
            wordFilter.value = '';
            renderWordList();
            showPlaceholder();
        });
    });

    // Filter words
    wordFilter.addEventListener('input', () => {
        renderWordList();
    });

    // Render word list
    function renderWordList() {
        const data = categoryDataMap[currentCategory] || [];
        const filterText = wordFilter.value.toLowerCase().trim();

        filteredWords = data.filter(item =>
            item.wrong.toLowerCase().includes(filterText) ||
            item.correct.toLowerCase().includes(filterText)
        );

        wordListContainer.innerHTML = filteredWords.map((item, index) => `
            <div class="word-item ${index === currentWordIndex ? 'active' : ''}" data-index="${index}">
                <span class="wrong-word">${item.wrong}</span>
                <span class="arrow">→</span>
            </div>
        `).join('');

        // Add click handlers
        document.querySelectorAll('.word-item').forEach(item => {
            item.addEventListener('click', () => {
                const index = parseInt(item.dataset.index);
                selectWord(index);
            });
        });
    }

    // Select a word
    function selectWord(index) {
        currentWordIndex = index;
        const word = filteredWords[index];

        // Update active state in list
        document.querySelectorAll('.word-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        // Show word detail
        showWordDetail(word);
    }

    // Show placeholder
    function showPlaceholder() {
        wordDetailPanel.innerHTML = `
            <div class="detail-placeholder">
                <span class="placeholder-icon">👈</span>
                <p>왼쪽 목록에서 학습할 표현을 선택하세요</p>
            </div>
        `;
    }

    // Show word detail
    function showWordDetail(word) {
        const categoryLabel = categoryTitles[currentCategory];

        wordDetailPanel.innerHTML = `
            <div class="word-detail-content">
                <div class="detail-header">
                    <span class="detail-wrong">${word.wrong}</span>
                    <span class="detail-category">${categoryLabel}</span>
                </div>
                
                <div class="detail-arrow">⬇️</div>
                
                <div class="detail-correct">✓ ${word.correct}</div>
                
                <div class="detail-section">
                    <h4>📝 예시</h4>
                    <div class="detail-example">
                        ${formatExample(word.example)}
                    </div>
                </div>
                
                <div class="detail-nav">
                    <button class="detail-nav-btn" id="prev-word" ${currentWordIndex === 0 ? 'disabled' : ''}>
                        ← 이전
                    </button>
                    <button class="detail-nav-btn" id="next-word" ${currentWordIndex === filteredWords.length - 1 ? 'disabled' : ''}>
                        다음 →
                    </button>
                </div>
            </div>
        `;

        // Add navigation handlers
        document.getElementById('prev-word')?.addEventListener('click', () => {
            if (currentWordIndex > 0) selectWord(currentWordIndex - 1);
        });
        document.getElementById('next-word')?.addEventListener('click', () => {
            if (currentWordIndex < filteredWords.length - 1) selectWord(currentWordIndex + 1);
        });
    }

    // Format example with highlighting
    function formatExample(example) {
        if (!example) return '';

        // Split by arrow
        const parts = example.split('→');
        if (parts.length === 2) {
            return `<span class="before">${parts[0].trim()}</span> → <span class="after">${parts[1].trim()}</span>`;
        }
        return example;
    }

    // Initialize word list
    renderWordList();

    // Keyboard navigation for word list
    document.addEventListener('keydown', (e) => {
        const learnTab = document.getElementById('learn');
        if (learnTab && learnTab.classList.contains('active')) {
            if (e.key === 'ArrowDown' && currentWordIndex < filteredWords.length - 1) {
                e.preventDefault();
                selectWord(currentWordIndex + 1);
            } else if (e.key === 'ArrowUp' && currentWordIndex > 0) {
                e.preventDefault();
                selectWord(currentWordIndex - 1);
            }
        }
    });

    // =====================
    // Document Section
    // =====================
    const docTabs = document.querySelectorAll('.doc-tab');
    const docContents = document.querySelectorAll('.doc-content');

    docTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const docId = tab.dataset.doc;

            // Update active tab
            docTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Show corresponding content
            docContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `doc-${docId}`) {
                    content.classList.add('active');
                }
            });
        });
    });

    // =====================
    // Search Section
    // =====================
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const searchResults = document.getElementById('search-results');
    const hintTags = document.querySelectorAll('.hint-tag');

    function performSearch(query) {
        if (!query.trim()) {
            searchResults.innerHTML = `
                <div class="initial-message">
                    <span class="icon">💡</span>
                    <p>검색어를 입력하면 해당 표현이 올바른지,<br>또는 어떻게 순화해야 하는지 알려드립니다.</p>
                </div>
            `;
            return;
        }

        const normalizedQuery = query.trim().toLowerCase();

        // Search in wrong terms
        const wrongMatches = allTerms.filter(term =>
            term.wrong.toLowerCase().includes(normalizedQuery)
        );

        // Search in correct terms
        const correctMatches = allTerms.filter(term =>
            term.correct.toLowerCase().includes(normalizedQuery)
        );

        let html = '';

        if (wrongMatches.length > 0) {
            wrongMatches.forEach(match => {
                const categoryLabel = getCategoryLabel(match.category);
                html += `
                    <div class="result-card">
                        <div class="result-header">
                            <span class="result-original">${highlightMatch(match.wrong, normalizedQuery)}</span>
                            <span class="result-tag tag-wrong">순화 필요</span>
                        </div>
                        <div class="result-arrow">↓</div>
                        <div class="result-refined">✓ ${match.correct}</div>
                        <div class="result-explanation">
                            <strong>예시:</strong> ${match.example}<br>
                            <strong>분류:</strong> ${categoryLabel}
                        </div>
                    </div>
                `;
            });
        }

        if (correctMatches.length > 0 && wrongMatches.length === 0) {
            correctMatches.slice(0, 3).forEach(match => {
                html += `
                    <div class="result-card" style="border-left-color: var(--secondary);">
                        <div class="result-header">
                            <span class="result-refined" style="color: var(--secondary);">✓ ${highlightMatch(match.correct, normalizedQuery)}</span>
                            <span class="result-tag tag-correct">올바른 표현</span>
                        </div>
                        <div class="result-explanation">
                            이 표현은 올바른 순화 표현입니다.<br>
                            <strong>순화 전:</strong> ${match.wrong}
                        </div>
                    </div>
                `;
            });
        }

        if (wrongMatches.length === 0 && correctMatches.length === 0) {
            html = `
                <div class="no-result">
                    <span class="icon">🔍</span>
                    <p>"${query}"에 대한 검색 결과가 없습니다.<br>
                    다른 검색어를 시도해 보세요.</p>
                </div>
            `;
        }

        searchResults.innerHTML = html;
    }

    function getCategoryLabel(category) {
        const labels = {
            admin: '행정용어',
            japanese: '일본어투 표현',
            foreign: '외래어/외국어'
        };
        return labels[category] || '기타';
    }

    function highlightMatch(text, query) {
        const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
        return text.replace(regex, '<mark style="background: var(--accent); color: var(--bg-dark); padding: 0 2px; border-radius: 2px;">$1</mark>');
    }

    function escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    searchBtn.addEventListener('click', () => {
        performSearch(searchInput.value);
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });

    // Live search with debounce
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(searchInput.value);
        }, 300);
    });

    hintTags.forEach(tag => {
        tag.addEventListener('click', () => {
            searchInput.value = tag.dataset.search;
            performSearch(tag.dataset.search);
        });
    });

    // =====================
    // Quiz Section
    // =====================
    const quizOptions = document.querySelectorAll('.quiz-option');
    const countBtns = document.querySelectorAll('.count-btn');
    const startQuizBtn = document.getElementById('start-quiz');
    const quizStart = document.getElementById('quiz-start');
    const quizArea = document.getElementById('quiz-area');
    const quizResult = document.getElementById('quiz-result');
    const quizQuestionBox = document.getElementById('quiz-question-box');
    const quizProgressBar = document.getElementById('quiz-progress-bar');
    const quizCurrentSpan = document.getElementById('quiz-current');
    const quizTotalSpan = document.getElementById('quiz-total');
    const quizFeedback = document.getElementById('quiz-feedback');
    const nextQuestionBtn = document.getElementById('next-question');
    const retryQuizBtn = document.getElementById('retry-quiz');
    const reviewWrongBtn = document.getElementById('review-wrong');

    quizOptions.forEach(option => {
        option.addEventListener('click', () => {
            quizOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            quizType = option.dataset.type;
        });
    });

    countBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            countBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            quizCount = parseInt(btn.dataset.count);
        });
    });

    startQuizBtn.addEventListener('click', () => {
        startQuiz();
    });

    function startQuiz() {
        currentQuizIndex = 0;
        score = 0;
        wrongAnswers = [];

        quizQuestions = generateQuizQuestions(quizType, quizCount);

        quizStart.classList.add('hidden');
        quizResult.classList.add('hidden');
        quizArea.classList.remove('hidden');
        quizTotalSpan.textContent = quizCount;

        showQuestion();
    }

    function showQuestion() {
        const question = quizQuestions[currentQuizIndex];

        quizCurrentSpan.textContent = currentQuizIndex + 1;
        quizProgressBar.style.width = `${((currentQuizIndex) / quizCount) * 100}%`;

        quizFeedback.classList.add('hidden');
        quizFeedback.classList.remove('correct', 'wrong');
        nextQuestionBtn.classList.add('hidden');

        let html = '';

        if (question.type === 'choice') {
            html = `
                <p class="question-text">${question.question}</p>
                <div class="answer-options">
                    ${question.options.map((opt, i) => `
                        <button class="answer-btn" data-answer="${opt}">${i + 1}. ${opt}</button>
                    `).join('')}
                </div>
            `;
        } else if (question.type === 'ox') {
            html = `
                <p class="question-text">${question.question}</p>
                <div class="ox-buttons">
                    <button class="ox-btn o-btn" data-answer="O">⭕</button>
                    <button class="ox-btn x-btn" data-answer="X">❌</button>
                </div>
            `;
        } else if (question.type === 'typing') {
            html = `
                <p class="question-text">${question.question}</p>
                <div class="typing-input-container">
                    <input type="text" id="typing-answer" placeholder="순화 표현을 입력하세요" autocomplete="off">
                    <button class="submit-answer-btn" id="submit-typing">확인</button>
                </div>
            `;
        }

        quizQuestionBox.innerHTML = html;

        if (question.type === 'choice') {
            document.querySelectorAll('.answer-btn').forEach(btn => {
                btn.addEventListener('click', () => handleAnswer(btn.dataset.answer));
            });
        } else if (question.type === 'ox') {
            document.querySelectorAll('.ox-btn').forEach(btn => {
                btn.addEventListener('click', () => handleAnswer(btn.dataset.answer));
            });
        } else if (question.type === 'typing') {
            const typingInput = document.getElementById('typing-answer');
            const submitBtn = document.getElementById('submit-typing');

            typingInput.focus();

            submitBtn.addEventListener('click', () => {
                handleAnswer(typingInput.value.trim());
            });

            typingInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    handleAnswer(typingInput.value.trim());
                }
            });
        }
    }

    function handleAnswer(userAnswer) {
        const question = quizQuestions[currentQuizIndex];
        let isCorrect = false;

        if (question.type === 'typing') {
            isCorrect = question.answer.some(ans =>
                ans.toLowerCase() === userAnswer.toLowerCase()
            );
        } else {
            isCorrect = userAnswer === question.answer;
        }

        if (isCorrect) {
            score++;
        } else {
            wrongAnswers.push(question);
        }

        if (question.type === 'choice') {
            document.querySelectorAll('.answer-btn').forEach(btn => {
                btn.disabled = true;
                if (btn.dataset.answer === question.answer) {
                    btn.classList.add('correct');
                } else if (btn.dataset.answer === userAnswer && !isCorrect) {
                    btn.classList.add('wrong');
                }
            });
        } else if (question.type === 'ox') {
            document.querySelectorAll('.ox-btn').forEach(btn => {
                btn.disabled = true;
                if (btn.dataset.answer === question.answer) {
                    btn.classList.add('correct');
                } else if (btn.dataset.answer === userAnswer && !isCorrect) {
                    btn.classList.add('wrong');
                }
            });
        }

        quizFeedback.classList.remove('hidden');
        quizFeedback.classList.add(isCorrect ? 'correct' : 'wrong');

        const feedbackIcon = quizFeedback.querySelector('.feedback-icon');
        const feedbackText = quizFeedback.querySelector('.feedback-text');

        if (isCorrect) {
            feedbackIcon.textContent = '🎉';
            feedbackText.innerHTML = `<strong>정답!</strong>`;
        } else {
            feedbackIcon.textContent = '😥';
            if (question.type === 'typing') {
                feedbackText.innerHTML = `<strong>오답!</strong><br>정답: ${question.answer[0]}<br>${question.explanation}`;
            } else {
                feedbackText.innerHTML = `<strong>오답!</strong><br>정답: ${question.answer}<br>${question.explanation}`;
            }
        }

        if (currentQuizIndex < quizCount - 1) {
            nextQuestionBtn.textContent = '다음 문제 →';
        } else {
            nextQuestionBtn.textContent = '결과 보기 →';
        }
        nextQuestionBtn.classList.remove('hidden');
    }

    nextQuestionBtn.addEventListener('click', () => {
        currentQuizIndex++;

        if (currentQuizIndex >= quizCount) {
            showResult();
        } else {
            showQuestion();
        }
    });

    function showResult() {
        quizArea.classList.add('hidden');
        quizResult.classList.remove('hidden');

        const scoreNumber = document.getElementById('score-number');
        const scoreTotal = document.getElementById('score-total');
        const resultIcon = document.getElementById('result-icon');
        const resultTitle = document.getElementById('result-title');
        const resultMessage = document.getElementById('result-message');

        scoreNumber.textContent = score;
        scoreTotal.textContent = quizCount;

        const percentage = (score / quizCount) * 100;

        if (percentage === 100) {
            resultIcon.textContent = '🏆';
            resultTitle.textContent = '완벽합니다!';
            resultMessage.textContent = '훌륭합니다! 공공언어에 대한 완벽한 이해도를 보여주셨습니다.';
        } else if (percentage >= 80) {
            resultIcon.textContent = '🎉';
            resultTitle.textContent = '훌륭합니다!';
            resultMessage.textContent = '공공언어에 대한 높은 이해도를 가지고 계십니다.';
        } else if (percentage >= 60) {
            resultIcon.textContent = '👍';
            resultTitle.textContent = '잘 하셨습니다!';
            resultMessage.textContent = '조금 더 학습하시면 더 좋은 결과를 얻을 수 있습니다.';
        } else if (percentage >= 40) {
            resultIcon.textContent = '💪';
            resultTitle.textContent = '분발하세요!';
            resultMessage.textContent = '학습 탭에서 더 많은 표현을 공부해 보세요.';
        } else {
            resultIcon.textContent = '📚';
            resultTitle.textContent = '학습이 필요합니다';
            resultMessage.textContent = '학습 탭에서 기초부터 차근차근 공부해 보세요.';
        }

        if (wrongAnswers.length > 0) {
            reviewWrongBtn.style.display = 'inline-block';
        } else {
            reviewWrongBtn.style.display = 'none';
        }
    }

    retryQuizBtn.addEventListener('click', () => {
        quizResult.classList.add('hidden');
        quizStart.classList.remove('hidden');
    });

    reviewWrongBtn.addEventListener('click', () => {
        document.querySelector('[data-tab="search"]').click();

        let html = '<h3 style="margin-bottom: 1rem; color: var(--danger);">틀린 문제 복습</h3>';

        wrongAnswers.forEach(q => {
            const term = allTerms.find(t =>
                q.question.includes(t.wrong) ||
                q.question.includes(t.correct)
            );

            if (term) {
                html += `
                    <div class="result-card">
                        <div class="result-header">
                            <span class="result-original">${term.wrong}</span>
                            <span class="result-tag tag-wrong">순화 필요</span>
                        </div>
                        <div class="result-arrow">↓</div>
                        <div class="result-refined">✓ ${term.correct}</div>
                        <div class="result-explanation">
                            <strong>예시:</strong> ${term.example}
                        </div>
                    </div>
                `;
            }
        });

        searchResults.innerHTML = html;
    });

    // =====================
    // Guide Accordion
    // =====================
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.accordion-item').forEach(acc => {
                acc.classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    if (accordionHeaders.length > 0) {
        accordionHeaders[0].parentElement.classList.add('active');
    }

    // =====================
    // Initialization
    // =====================
    quizOptions[0]?.classList.add('active');

    console.log('공공언어 바로 쓰기 앱이 시작되었습니다.');
    console.log(`총 ${allTerms.length}개의 학습 데이터가 로드되었습니다.`);
});
