// Don't Copy My Code 
        // Get elements
        const inputText = document.getElementById('inputText');
        const outputText = document.getElementById('outputText');
        const charCount = document.getElementById('charCount');
        const wordCount = document.getElementById('wordCount');
        const copyBtn = document.getElementById('copyBtn');
        const themeToggle = document.getElementById('themeToggle');
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        const styleInfo = document.getElementById('styleInfo');
        const tooltip = document.getElementById('tooltip');
        const titleStyle = document.getElementById('titleStyle');
        const controlButtons = document.querySelectorAll('.control-btn[data-action]');

        let currentAction = 'titleCase';

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            const savedTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', savedTheme);
            
            const savedText = localStorage.getItem('savedText');
            if (savedText) {
                inputText.value = savedText;
                performConversion(currentAction);
            }
            updateCounters();
        });

        // Input handler
        inputText.addEventListener('input', function() {
            updateCounters();
            localStorage.setItem('savedText', inputText.value);
            performConversion(currentAction);
        });

        // Button handlers
        controlButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const action = btn.dataset.action;
                controlButtons.forEach(function(b) {
                    b.classList.remove('active');
                });
                if (action !== 'clear') {
                    btn.classList.add('active');
                    currentAction = action;
                }
                performConversion(action);
            });
        });

        // Copy button
        copyBtn.addEventListener('click', async function() {
            const text = outputText.value;
            if (!text) {
                showToast('Nothing to copy!');
                return;
            }
            
            try {
                await navigator.clipboard.writeText(text);
                copyBtn.classList.add('copied');
                showToast('Copied to clipboard!');
                setTimeout(function() {
                    copyBtn.classList.remove('copied');
                }, 2000);
            } catch (err) {
                outputText.select();
                document.execCommand('copy');
                showToast('Copied!');
            }
        });

        // Theme toggle
        themeToggle.addEventListener('click', function() {
            const current = document.documentElement.getAttribute('data-theme');
            const newTheme = current === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });

        // Tooltip
        styleInfo.addEventListener('click', function(e) {
            e.stopPropagation();
            tooltip.classList.toggle('show');
            const rect = styleInfo.getBoundingClientRect();
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.bottom + 10) + 'px';
        });

        document.addEventListener('click', function() {
            tooltip.classList.remove('show');
        });

        // Title style change
        titleStyle.addEventListener('change', function() {
            if (currentAction === 'titleCase') {
                performConversion('titleCase');
            }
        });

        // Conversion functions
        function performConversion(action) {
            const text = inputText.value;
            let result = '';
            
            switch(action) {
                case 'titleCase':
                    result = toTitleCase(text);
                    break;
                case 'sentenceCase':
                    result = toSentenceCase(text);
                    break;
                case 'upperCase':
                    result = text.toUpperCase();
                    break;
                case 'lowerCase':
                    result = text.toLowerCase();
                    break;
                case 'toggleCase':
                    result = toggleCase(text);
                    break;
                case 'alternatingCase':
                    result = toAlternatingCase(text);
                    break;
                case 'capitalizeEvery':
                    result = capitalizeEveryWord(text);
                    break;
                case 'hyphenate':
                    result = hyphenateText(text);
                    break;
                case 'removeSpaces':
                    result = text.replace(/\s+/g, ' ').trim();
                    break;
                case 'clear':
                    inputText.value = '';
                    result = '';
                    updateCounters();
                    localStorage.setItem('savedText', '');
                    break;
            }
            
            outputText.value = result;
        }

        function toTitleCase(text) {
            if (!text) return '';
            
            const style = titleStyle.value;
            const smallWords = {
                smart: ['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'at', 'by', 'from', 'in', 'of', 'on', 'to', 'up', 'with', 'as'],
                chicago: ['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'at', 'by', 'from', 'in', 'of', 'on', 'to', 'up', 'with', 'as', 'if'],
                simple: []
            };
            
            const wordsToLowercase = smallWords[style] || smallWords.smart;
            const words = text.toLowerCase().split(/\s+/);
            
            return words.map(function(word, index) {
                if (index === 0 || index === words.length - 1) {
                    return capitalizeWord(word);
                }
                
                if (index > 0 && words[index - 1].endsWith(':')) {
                    return capitalizeWord(word);
                }
                
                if (word.includes('-')) {
                    return word.split('-').map(function(part) {
                        return capitalizeWord(part);
                    }).join('-');
                }
                
                const cleanWord = word.replace(/[^\w'-]/g, '');
                if (wordsToLowercase.indexOf(cleanWord) !== -1) {
                    return word;
                }
                
                return capitalizeWord(word);
            }).join(' ');
        }

        function capitalizeWord(word) {
            if (!word) return word;
            return word.charAt(0).toUpperCase() + word.slice(1);
        }

        function toSentenceCase(text) {
            if (!text) return '';
            let result = text.toLowerCase();
            result = result.charAt(0).toUpperCase() + result.slice(1);
            result = result.replace(/([.!?]\s+)([a-z])/g, function(match, separator, letter) {
                return separator + letter.toUpperCase();
            });
            return result;
        }

        function toggleCase(text) {
            return text.split('').map(function(char) {
                return char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
            }).join('');
        }

        function toAlternatingCase(text) {
            let toggle = false;
            return text.split('').map(function(char) {
                if (/[a-zA-Z]/.test(char)) {
                    const result = toggle ? char.toUpperCase() : char.toLowerCase();
                    toggle = !toggle;
                    return result;
                }
                return char;
            }).join('');
        }

        function capitalizeEveryWord(text) {
            return text.split(/\s+/).map(function(word) {
                return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
            }).join(' ');
        }

        function hyphenateText(text) {
            // Convert to lowercase, replace spaces and special characters with hyphens
            return text
                .toLowerCase()
                .trim()
                .replace(/[^\w\s-]/g, '') // Remove special characters except spaces and hyphens
                .replace(/\s+/g, '-')      // Replace spaces with hyphens
                .replace(/-+/g, '-')       // Replace multiple hyphens with single hyphen
                .replace(/^-+|-+$/g, '');  // Remove leading/trailing hyphens
        }

        function updateCounters() {
            const text = inputText.value;
            const chars = text.length;
            const words = text.trim() ? text.trim().split(/\s+/).length : 0;
            
            charCount.textContent = chars + ' character' + (chars !== 1 ? 's' : '');
            wordCount.textContent = words + ' word' + (words !== 1 ? 's' : '');
        }

        function showToast(message) {
            toastMessage.textContent = message;
            toast.classList.add('show');
            setTimeout(function() {
                toast.classList.remove('show');
            }, 3000);
        }