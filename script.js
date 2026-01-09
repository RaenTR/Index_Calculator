// BMI Calculator Script

const bmiForm = document.getElementById('bmiForm');
const resultContainer = document.getElementById('resultContainer');
const bmiValue = document.getElementById('bmiValue');
const bmiCategory = document.getElementById('bmiCategory');
const bmiIndicator = document.getElementById('bmiIndicator');
const healthAdvice = document.getElementById('healthAdvice');

// Theme and Unit System
let currentTheme = 'dark';
let currentUnit = 'metric'; // 'metric' or 'imperial'

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.classList.toggle('light-mode');
    themeIcon.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
    
    // Save theme preference
    localStorage.setItem('theme', currentTheme);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    currentTheme = savedTheme;
    if (currentTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.textContent = '☀️';
    }
}

// Unit System Toggle
const metricBtn = document.getElementById('metricBtn');
const imperialBtn = document.getElementById('imperialBtn');
const heightLabel = document.getElementById('heightLabel');
const weightLabel = document.getElementById('weightLabel');
const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const heightInputContainer = document.getElementById('heightInputContainer');

function switchToMetric() {
    currentUnit = 'metric';
    metricBtn.classList.add('active');
    imperialBtn.classList.remove('active');
    
    heightLabel.textContent = 'Boy (cm)';
    weightLabel.textContent = 'Kilo (kg)';
    heightInput.placeholder = 'Örn: 175';
    weightInput.placeholder = 'Örn: 70';
    
    // Reset to single height input
    heightInputContainer.innerHTML = `
        <input type="number" id="height" name="height" placeholder="Örn: 175" min="50" max="250"
            step="0.1" required
            class="input-field w-full px-5 py-4 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800 font-medium text-lg">
    `;
    
    localStorage.setItem('unit', 'metric');
}

function switchToImperial() {
    currentUnit = 'imperial';
    imperialBtn.classList.add('active');
    metricBtn.classList.remove('active');
    
    heightLabel.textContent = 'Boy (feet/inches)';
    weightLabel.textContent = 'Kilo (lbs)';
    weightInput.placeholder = 'Örn: 154';
    
    // Create feet and inches inputs
    heightInputContainer.innerHTML = `
        <div class="height-inputs">
            <input type="number" id="heightFeet" name="heightFeet" placeholder="Feet" min="3" max="8"
                required class="input-field px-4 py-4 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800 font-medium text-lg">
            <input type="number" id="heightInches" name="heightInches" placeholder="Inches" min="0" max="11"
                required class="input-field px-4 py-4 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800 font-medium text-lg">
        </div>
    `;
    
    localStorage.setItem('unit', 'imperial');
}

metricBtn.addEventListener('click', switchToMetric);
imperialBtn.addEventListener('click', switchToImperial);

// Load saved unit preference
const savedUnit = localStorage.getItem('unit');
if (savedUnit === 'imperial') {
    switchToImperial();
}

// Unit conversion functions
function feetInchesToCm(feet, inches) {
    return (feet * 12 + inches) * 2.54;
}

function lbsToKg(lbs) {
    return lbs * 0.453592;
}

function kgToLbs(kg) {
    return kg / 0.453592;
}

function cmToFeetInches(cm) {
    const totalInches = cm / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return { feet, inches };
}

// BMI Categories and their properties
const bmiCategories = {
    underweight: {
        name: 'Zayıf',
        color: 'bg-blue-500',
        range: [0, 18.5],
        advice: 'Beden kitle indeksiniz normalin altında. Dengeli ve kalori açısından zengin bir beslenme programı oluşturmanız önerilir.',
        getTips: (age, gender) => {
            const tips = ['🥗 Protein açısından zengin gıdalar tüketin (tavuk, balık, yumurta, baklagiller)'];
            if (age < 18) {
                tips.push('👶 Büyüme döneminde olduğunuz için dengeli beslenme çok önemli');
                tips.push('🏃 Düzenli fiziksel aktivite ile kas kütlenizi artırın');
            } else if (age > 65) {
                tips.push('👴 Yaşınız nedeniyle protein ihtiyacınız artmış olabilir');
                tips.push('💊 Vitamin ve mineral takviyesi için doktorunuza danışın');
            }
            tips.push('📊 Günde 5-6 öğün küçük porsiyonlar halinde beslenin');
            return tips;
        }
    },
    normal: {
        name: 'Normal',
        color: 'bg-green-500',
        range: [18.5, 25],
        advice: 'Tebrikler! Beden kitle indeksiniz ideal aralıkta. Sağlıklı yaşam tarzınızı sürdürün!',
        getTips: (age, gender) => {
            const tips = ['✅ Mevcut beslenme düzeninizi koruyun'];
            if (gender === 'female' && age >= 18 && age <= 50) {
                tips.push('🤰 Hamilelik planlıyorsanız folik asit takviyesi alın');
                tips.push('🦴 Kemik sağlığı için kalsiyum ve D vitamini alımına dikkat edin');
            }
            if (age > 40) {
                tips.push('💪 Kas kaybını önlemek için kuvvet antrenmanları yapın');
            }
            tips.push('🏃 Haftada en az 150 dakika orta tempolu egzersiz yapın');
            tips.push('💧 Günde en az 2-3 litre su için');
            return tips;
        }
    },
    overweight: {
        name: 'Fazla Kilolu',
        color: 'bg-yellow-500',
        range: [25, 30],
        advice: 'Beden kitle indeksiniz normalin üzerinde. Sağlıklı beslenme ve düzenli fiziksel aktivite ile ideal kilonuza ulaşabilirsiniz.',
        getTips: (age, gender) => {
            const tips = ['🥗 Porsiyon kontrolü yapın ve işlenmiş gıdalardan kaçının'];
            if (gender === 'male') {
                tips.push('⚠️ Erkeklerde karın bölgesinde yağlanma kalp hastalığı riskini artırır');
            } else {
                tips.push('⚠️ PCOS riski artabilir, düzenli kontrol yaptırın');
            }
            if (age > 50) {
                tips.push('🦴 Eklem sağlığını korumak için düşük etkili egzersizler tercih edin');
            }
            tips.push('🚶 Günde en az 10.000 adım atmayı hedefleyin');
            tips.push('😴 Kaliteli uyku metabolizmayı düzenler (7-9 saat)');
            return tips;
        }
    },
    obese: {
        name: 'Obez',
        color: 'bg-orange-500',
        range: [30, 35],
        advice: 'Beden kitle indeksiniz obezite sınırında. Sağlık riskleri artabilir. Bir doktor veya diyetisyen ile görüşerek kişiselleştirilmiş program oluşturun.',
        getTips: (age, gender) => {
            const tips = ['⚕️ Mutlaka bir sağlık uzmanına danışın'];
            if (age > 40) {
                tips.push('💉 Diyabet taraması yaptırın');
                tips.push('❤️ Kan basıncı ve kolesterol değerlerinizi kontrol ettirin');
            }
            if (gender === 'male') {
                tips.push('⚠️ Kalp hastalığı riski yüksek, kardiyoloji kontrolü önerilir');
            }
            tips.push('🏊 Yüzme gibi eklemleri yormayan egzersizler tercih edin');
            tips.push('🎯 Ayda 2-4 kg gibi gerçekçi hedefler koyun');
            return tips;
        }
    },
    severelyObese: {
        name: 'İleri Derecede Obez',
        color: 'bg-red-500',
        range: [35, Infinity],
        advice: 'Beden kitle indeksiniz ciddi sağlık riskleri taşıyor. Acilen bir sağlık uzmanına danışmanız gerekmektedir.',
        getTips: (age, gender) => {
            const tips = ['🏥 Acil olarak bir endokrinoloji uzmanına başvurun'];
            tips.push('💊 İlaç tedavisi veya cerrahi seçenekler için doktorunuzla görüşün');
            tips.push('🧠 Psikolojik destek alın, duygusal yeme ile mücadele edin');
            if (age < 40) {
                tips.push('⚠️ Genç yaşta obezite uzun vadeli komplikasyon riskini artırır');
            }
            tips.push('👨‍⚕️ Multidisipliner bir ekip (diyetisyen, psikolog, doktor) ile çalışın');
            tips.push('📱 Kilo takip uygulamaları kullanarak ilerlemenizi izleyin');
            return tips;
        }
    }
};

// Calculate BMI
function calculateBMI(height, weight) {
    // Convert height from cm to meters
    const heightInMeters = height / 100;
    // BMI = weight (kg) / height² (m²)
    return weight / (heightInMeters * heightInMeters);
}

// Get BMI Category
function getBMICategory(bmi) {
    for (const [key, category] of Object.entries(bmiCategories)) {
        if (bmi >= category.range[0] && bmi < category.range[1]) {
            return category;
        }
    }
    return bmiCategories.severelyObese;
}

// Calculate indicator position on the scale (15-40 BMI range)
function calculateIndicatorPosition(bmi) {
    const minBMI = 15;
    const maxBMI = 40;
    const clampedBMI = Math.max(minBMI, Math.min(maxBMI, bmi));
    const percentage = ((clampedBMI - minBMI) / (maxBMI - minBMI)) * 100;
    return percentage;
}

// Calculate ideal weight range
function calculateIdealWeightRange(height) {
    const heightInMeters = height / 100;
    const minWeight = (18.5 * heightInMeters * heightInMeters).toFixed(1);
    const maxWeight = (24.9 * heightInMeters * heightInMeters).toFixed(1);
    return `${minWeight} - ${maxWeight} kg`;
}

// Display Results
function displayResults(bmi, category, age, gender, height) {
    // Show result container
    resultContainer.classList.remove('hidden');

    // Display user info
    document.getElementById('userAge').textContent = `${age} yaşında`;
    document.getElementById('userGender').textContent = gender === 'male' ? '👨 Erkek' : '👩 Kadın';

    // Display BMI value with animation
    const displayBMI = bmi.toFixed(1);
    bmiValue.textContent = displayBMI;

    // Display category
    bmiCategory.textContent = category.name;
    bmiCategory.className = `inline-block px-6 py-2 rounded-full text-white font-semibold category-badge ${category.color}`;

    // Update indicator position
    const position = calculateIndicatorPosition(bmi);
    bmiIndicator.style.left = `calc(${position}% - 8px)`; // -8px to center the indicator

    // Display ideal weight range
    document.getElementById('idealWeight').textContent = calculateIdealWeightRange(height);

    // Display health advice
    healthAdvice.textContent = category.advice;

    // Display personalized tips
    const tipsContainer = document.getElementById('personalizedTips');
    const tips = category.getTips(age, gender);
    tipsContainer.innerHTML = tips.map(tip => `
        <div class="flex items-start gap-2 p-2 bg-white/5 rounded-lg">
            <span class="text-xs leading-relaxed">${tip}</span>
        </div>
    `).join('');

    // Scroll to results smoothly
    setTimeout(() => {
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Form Submit Handler
bmiForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get input values
    const age = parseInt(document.getElementById('age').value);
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    
    let height, weight;
    
    if (currentUnit === 'metric') {
        height = parseFloat(document.getElementById('height').value);
        weight = parseFloat(document.getElementById('weight').value);
    } else {
        // Imperial system
        const feet = parseFloat(document.getElementById('heightFeet').value);
        const inches = parseFloat(document.getElementById('heightInches').value);
        const lbs = parseFloat(document.getElementById('weight').value);
        
        if (!feet || !inches || !lbs) {
            alert('Lütfen tüm alanları doldurun!');
            return;
        }
        
        height = feetInchesToCm(feet, inches);
        weight = lbsToKg(lbs);
    }

    // Validate inputs
    if (!age || !gender || !height || !weight || height <= 0 || weight <= 0) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }

    if (age < 2 || age > 120) {
        alert('Yaş değeri 2-120 arasında olmalıdır!');
        return;
    }

    if (height < 50 || height > 250) {
        alert('Boy değeri geçerli aralıkta olmalıdır!');
        return;
    }

    if (weight < 20 || weight > 300) {
        alert('Kilo değeri geçerli aralıkta olmalıdır!');
        return;
    }

    // Calculate BMI
    const bmi = calculateBMI(height, weight);

    // Get category
    const category = getBMICategory(bmi);

    // Display results
    displayResults(bmi, category, age, gender, height);
});

// Add input validation for better UX
const inputs = document.querySelectorAll('input[type="number"]');
inputs.forEach(input => {
    input.addEventListener('input', (e) => {
        // Remove non-numeric characters except decimal point
        e.target.value = e.target.value.replace(/[^0-9.]/g, '');

        // Ensure only one decimal point
        const parts = e.target.value.split('.');
        if (parts.length > 2) {
            e.target.value = parts[0] + '.' + parts.slice(1).join('');
        }
    });
});

// Add keyboard shortcut (Enter to calculate)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.activeElement.tagName === 'INPUT') {
        e.preventDefault();
        bmiForm.dispatchEvent(new Event('submit'));
    }
});

// BMI History Management
let bmiHistory = JSON.parse(localStorage.getItem('bmiHistory')) || [];

function saveBMIResult(bmi, category, age, gender, height, weight) {
    const result = {
        id: Date.now(),
        date: new Date().toLocaleDateString('tr-TR'),
        time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        bmi: parseFloat(bmi.toFixed(1)),
        category: category.name,
        age,
        gender,
        height: parseFloat(height.toFixed(1)),
        weight: parseFloat(weight.toFixed(1)),
        unit: currentUnit
    };
    
    bmiHistory.unshift(result); // Add to beginning
    
    // Keep only last 50 records
    if (bmiHistory.length > 50) {
        bmiHistory = bmiHistory.slice(0, 50);
    }
    
    localStorage.setItem('bmiHistory', JSON.stringify(bmiHistory));
    
    // Show success message
    showNotification('✅ BMI sonucunuz kaydedildi!', 'success');
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-xl text-white font-medium transition-all transform translate-x-full`;
    
    if (type === 'success') {
        notification.classList.add('bg-green-500');
    } else if (type === 'error') {
        notification.classList.add('bg-red-500');
    } else {
        notification.classList.add('bg-blue-500');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function displayHistory() {
    const historyContent = document.getElementById('historyContent');
    
    if (bmiHistory.length === 0) {
        historyContent.innerHTML = `
            <div class="text-center py-8 text-white/70">
                <span class="text-4xl mb-4 block">📊</span>
                <p>Henüz kayıtlı BMI sonucunuz yok.</p>
                <p class="text-sm mt-2">İlk hesaplamanızı yapın ve kaydedin!</p>
            </div>
        `;
        return;
    }
    
    historyContent.innerHTML = bmiHistory.map((record, index) => {
        const categoryColor = getBMICategory(record.bmi).color;
        const weightDisplay = record.unit === 'imperial' ? 
            `${kgToLbs(record.weight).toFixed(1)} lbs` : 
            `${record.weight} kg`;
        const heightDisplay = record.unit === 'imperial' ? 
            (() => {
                const { feet, inches } = cmToFeetInches(record.height);
                return `${feet}'${inches}"`;
            })() : 
            `${record.height} cm`;
            
        return `
            <div class="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all">
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <div class="flex items-center gap-3 mb-2">
                            <span class="text-2xl font-bold text-white">${record.bmi}</span>
                            <span class="px-3 py-1 ${categoryColor} text-white text-sm rounded-full">${record.category}</span>
                        </div>
                        <div class="text-white/70 text-sm">
                            ${record.age} yaşında • ${record.gender === 'male' ? '👨 Erkek' : '👩 Kadın'}
                        </div>
                        <div class="text-white/60 text-xs mt-1">
                            ${heightDisplay} • ${weightDisplay}
                        </div>
                    </div>
                    <div class="text-right text-white/60 text-xs">
                        <div>${record.date}</div>
                        <div>${record.time}</div>
                    </div>
                </div>
                
                ${index > 0 ? (() => {
                    const prevRecord = bmiHistory[index - 1];
                    const diff = record.bmi - prevRecord.bmi;
                    const diffText = diff > 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1);
                    const diffColor = diff > 0 ? 'text-red-400' : diff < 0 ? 'text-green-400' : 'text-white/60';
                    return `
                        <div class="text-xs ${diffColor} flex items-center gap-1">
                            ${diff > 0 ? '📈' : diff < 0 ? '📉' : '➡️'} 
                            Önceki kayda göre: ${diffText}
                        </div>
                    `;
                })() : ''}
            </div>
        `;
    }).join('');
}

// Event Listeners for History
document.getElementById('saveResult').addEventListener('click', () => {
    if (!resultContainer.classList.contains('hidden')) {
        // Get current result data
        const currentBMI = parseFloat(bmiValue.textContent);
        const currentCategory = getBMICategory(currentBMI);
        const age = parseInt(document.getElementById('age').value);
        const gender = document.querySelector('input[name="gender"]:checked')?.value;
        
        let height, weight;
        if (currentUnit === 'metric') {
            height = parseFloat(document.getElementById('height').value);
            weight = parseFloat(document.getElementById('weight').value);
        } else {
            const feet = parseFloat(document.getElementById('heightFeet').value);
            const inches = parseFloat(document.getElementById('heightInches').value);
            height = feetInchesToCm(feet, inches);
            weight = lbsToKg(parseFloat(document.getElementById('weight').value));
        }
        
        saveBMIResult(currentBMI, currentCategory, age, gender, height, weight);
    } else {
        showNotification('⚠️ Önce BMI hesaplaması yapın!', 'error');
    }
});

document.getElementById('showHistory').addEventListener('click', () => {
    displayHistory();
    document.getElementById('historyModal').classList.remove('hidden');
});

document.getElementById('closeHistory').addEventListener('click', () => {
    document.getElementById('historyModal').classList.add('hidden');
});

document.getElementById('clearHistory').addEventListener('click', () => {
    if (confirm('Tüm BMI geçmişinizi silmek istediğinizden emin misiniz?')) {
        bmiHistory = [];
        localStorage.removeItem('bmiHistory');
        displayHistory();
        showNotification('🗑️ BMI geçmişi temizlendi!', 'info');
    }
});

document.getElementById('exportHistory').addEventListener('click', () => {
    if (bmiHistory.length === 0) {
        showNotification('⚠️ Dışa aktarılacak veri yok!', 'error');
        return;
    }
    
    const csvContent = [
        'Tarih,Saat,BMI,Kategori,Yaş,Cinsiyet,Boy,Kilo,Birim',
        ...bmiHistory.map(record => 
            `${record.date},${record.time},${record.bmi},${record.category},${record.age},${record.gender === 'male' ? 'Erkek' : 'Kadın'},${record.height},${record.weight},${record.unit}`
        )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `BMI_Gecmisi_${new Date().toLocaleDateString('tr-TR').replace(/\./g, '_')}.csv`;
    link.click();
    
    showNotification('📄 BMI geçmişi dışa aktarıldı!', 'success');
});

// Close modal when clicking outside
document.getElementById('historyModal').addEventListener('click', (e) => {
    if (e.target.id === 'historyModal') {
        document.getElementById('historyModal').classList.add('hidden');
    }
});

// Chart Management
let bmiChart = null;
let currentChartType = 'line';
let currentChartPeriod = 7;

function getChartColors() {
    const isDark = !document.body.classList.contains('light-mode');
    return {
        primary: isDark ? '#ffffff' : '#1a202c',
        secondary: isDark ? 'rgba(255, 255, 255, 0.9)' : '#2d3748',
        tertiary: isDark ? 'rgba(255, 255, 255, 0.8)' : '#4a5568',
        quaternary: isDark ? 'rgba(255, 255, 255, 0.7)' : '#718096',
        muted: isDark ? 'rgba(255, 255, 255, 0.6)' : '#a0aec0',
        grid: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        gradient: {
            start: 'rgba(240, 147, 251, 0.8)',
            end: 'rgba(245, 87, 108, 0.8)'
        }
    };
}

function getFilteredChartData() {
    if (bmiHistory.length === 0) return [];
    
    let filteredData = [...bmiHistory];
    
    if (currentChartPeriod === 7) {
        filteredData = filteredData.slice(0, 7);
    } else if (currentChartPeriod === 30) {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        filteredData = filteredData.filter(record => {
            const recordDate = new Date(record.date.split('.').reverse().join('-'));
            return recordDate >= thirtyDaysAgo;
        });
    }
    
    return filteredData.reverse(); // Reverse to show chronological order
}

function calculateChartStats(data) {
    if (data.length === 0) return null;
    
    const bmis = data.map(record => record.bmi);
    const weights = data.map(record => record.weight);
    
    const avgBMI = (bmis.reduce((a, b) => a + b, 0) / bmis.length).toFixed(1);
    const minBMI = Math.min(...bmis).toFixed(1);
    const maxBMI = Math.max(...bmis).toFixed(1);
    
    const avgWeight = (weights.reduce((a, b) => a + b, 0) / weights.length).toFixed(1);
    const weightChange = data.length > 1 ? (weights[weights.length - 1] - weights[0]).toFixed(1) : '0.0';
    const bmiChange = data.length > 1 ? (bmis[bmis.length - 1] - bmis[0]).toFixed(1) : '0.0';
    
    return {
        avgBMI,
        minBMI,
        maxBMI,
        avgWeight,
        weightChange: parseFloat(weightChange),
        bmiChange: parseFloat(bmiChange),
        recordCount: data.length
    };
}

function updateChartStats(data) {
    const stats = calculateChartStats(data);
    const chartStatsContainer = document.getElementById('chartStats');
    
    if (!stats) {
        chartStatsContainer.innerHTML = '';
        return;
    }
    
    const weightChangeIcon = stats.weightChange > 0 ? '📈' : stats.weightChange < 0 ? '📉' : '➡️';
    const bmiChangeIcon = stats.bmiChange > 0 ? '📈' : stats.bmiChange < 0 ? '📉' : '➡️';
    const weightChangeColor = stats.weightChange > 0 ? 'text-red-400' : stats.weightChange < 0 ? 'text-green-400' : 'text-quaternary';
    const bmiChangeColor = stats.bmiChange > 0 ? 'text-red-400' : stats.bmiChange < 0 ? 'text-green-400' : 'text-quaternary';
    
    chartStatsContainer.innerHTML = `
        <div class="bg-white/5 rounded-xl p-4 text-center">
            <div class="text-2xl font-bold text-primary mb-1">${stats.avgBMI}</div>
            <div class="text-xs text-quaternary">Ortalama BMI</div>
        </div>
        <div class="bg-white/5 rounded-xl p-4 text-center">
            <div class="text-2xl font-bold text-primary mb-1">${stats.recordCount}</div>
            <div class="text-xs text-quaternary">Toplam Kayıt</div>
        </div>
        <div class="bg-white/5 rounded-xl p-4 text-center">
            <div class="text-lg font-bold ${weightChangeColor} mb-1 flex items-center justify-center gap-1">
                <span>${weightChangeIcon}</span>
                <span>${stats.weightChange > 0 ? '+' : ''}${stats.weightChange} kg</span>
            </div>
            <div class="text-xs text-quaternary">Kilo Değişimi</div>
        </div>
        <div class="bg-white/5 rounded-xl p-4 text-center">
            <div class="text-lg font-bold ${bmiChangeColor} mb-1 flex items-center justify-center gap-1">
                <span>${bmiChangeIcon}</span>
                <span>${stats.bmiChange > 0 ? '+' : ''}${stats.bmiChange}</span>
            </div>
            <div class="text-xs text-quaternary">BMI Değişimi</div>
        </div>
    `;
}

function createBMIChart() {
    const chartData = getFilteredChartData();
    const chartContainer = document.getElementById('bmiChart');
    const noDataContainer = document.getElementById('noChartData');
    
    if (chartData.length < 2) {
        chartContainer.style.display = 'none';
        noDataContainer.classList.remove('hidden');
        document.getElementById('chartStats').innerHTML = '';
        return;
    }
    
    chartContainer.style.display = 'block';
    noDataContainer.classList.add('hidden');
    
    const colors = getChartColors();
    const ctx = chartContainer.getContext('2d');
    
    // Destroy existing chart
    if (bmiChart) {
        bmiChart.destroy();
    }
    
    const labels = chartData.map(record => `${record.date} ${record.time}`);
    const bmiData = chartData.map(record => record.bmi);
    const weightData = chartData.map(record => record.weight);
    
    const chartConfig = {
        type: currentChartType,
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'BMI',
                    data: bmiData,
                    borderColor: colors.gradient.start,
                    backgroundColor: currentChartType === 'line' ? 
                        ctx.createLinearGradient(0, 0, 0, 400) : colors.gradient.start,
                    borderWidth: 3,
                    fill: currentChartType === 'line',
                    tension: 0.4,
                    pointBackgroundColor: colors.gradient.start,
                    pointBorderColor: colors.primary,
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    yAxisID: 'y'
                },
                {
                    label: 'Kilo (kg)',
                    data: weightData,
                    borderColor: colors.gradient.end,
                    backgroundColor: currentChartType === 'line' ? 
                        'rgba(245, 87, 108, 0.1)' : colors.gradient.end,
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    pointBackgroundColor: colors.gradient.end,
                    pointBorderColor: colors.primary,
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    labels: {
                        color: colors.primary,
                        font: {
                            family: 'Inter',
                            size: 14
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: colors.primary,
                    bodyColor: colors.secondary,
                    borderColor: colors.grid,
                    borderWidth: 1,
                    cornerRadius: 12,
                    displayColors: true,
                    callbacks: {
                        title: function(context) {
                            const record = chartData[context[0].dataIndex];
                            return `${record.date} ${record.time}`;
                        },
                        afterBody: function(context) {
                            const record = chartData[context[0].dataIndex];
                            return [
                                `Kategori: ${record.category}`,
                                `Yaş: ${record.age}`,
                                `Cinsiyet: ${record.gender === 'male' ? 'Erkek' : 'Kadın'}`
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: colors.grid,
                        drawBorder: false
                    },
                    ticks: {
                        color: colors.quaternary,
                        font: {
                            family: 'Inter',
                            size: 12
                        },
                        maxTicksLimit: 8,
                        callback: function(value, index) {
                            const record = chartData[index];
                            return record ? record.date.split('.').slice(0, 2).join('.') : '';
                        }
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: {
                        color: colors.grid,
                        drawBorder: false
                    },
                    ticks: {
                        color: colors.quaternary,
                        font: {
                            family: 'Inter',
                            size: 12
                        }
                    },
                    title: {
                        display: true,
                        text: 'BMI',
                        color: colors.primary,
                        font: {
                            family: 'Inter',
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false,
                        color: colors.grid,
                        drawBorder: false
                    },
                    ticks: {
                        color: colors.quaternary,
                        font: {
                            family: 'Inter',
                            size: 12
                        }
                    },
                    title: {
                        display: true,
                        text: 'Kilo (kg)',
                        color: colors.primary,
                        font: {
                            family: 'Inter',
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeInOutQuart'
            }
        }
    };
    
    // Add gradient for line chart
    if (currentChartType === 'line') {
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(240, 147, 251, 0.3)');
        gradient.addColorStop(1, 'rgba(240, 147, 251, 0.05)');
        chartConfig.data.datasets[0].backgroundColor = gradient;
    }
    
    bmiChart = new Chart(ctx, chartConfig);
    updateChartStats(chartData);
}

// Chart Event Listeners
document.getElementById('showChart').addEventListener('click', () => {
    document.getElementById('chartModal').classList.remove('hidden');
    // Delay chart creation to ensure modal is visible
    setTimeout(() => {
        createBMIChart();
    }, 100);
});

document.getElementById('closeChart').addEventListener('click', () => {
    document.getElementById('chartModal').classList.add('hidden');
    if (bmiChart) {
        bmiChart.destroy();
        bmiChart = null;
    }
});

// Chart period buttons
document.getElementById('chartPeriod7').addEventListener('click', () => {
    currentChartPeriod = 7;
    document.querySelectorAll('.chart-period-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('chartPeriod7').classList.add('active');
    createBMIChart();
});

document.getElementById('chartPeriod30').addEventListener('click', () => {
    currentChartPeriod = 30;
    document.querySelectorAll('.chart-period-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('chartPeriod30').classList.add('active');
    createBMIChart();
});

document.getElementById('chartPeriodAll').addEventListener('click', () => {
    currentChartPeriod = 'all';
    document.querySelectorAll('.chart-period-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('chartPeriodAll').classList.add('active');
    createBMIChart();
});

// Chart type toggle
document.getElementById('chartTypeToggle').addEventListener('click', () => {
    const toggleBtn = document.getElementById('chartTypeToggle');
    if (currentChartType === 'line') {
        currentChartType = 'bar';
        toggleBtn.innerHTML = '📈 Çizgi Grafik';
    } else {
        currentChartType = 'line';
        toggleBtn.innerHTML = '📊 Çubuk Grafik';
    }
    createBMIChart();
});

// Close chart modal when clicking outside
document.getElementById('chartModal').addEventListener('click', (e) => {
    if (e.target.id === 'chartModal') {
        document.getElementById('chartModal').classList.add('hidden');
        if (bmiChart) {
            bmiChart.destroy();
            bmiChart = null;
        }
    }
});

// Update chart colors when theme changes
const originalThemeToggle = themeToggle.onclick;
themeToggle.onclick = function() {
    originalThemeToggle?.call(this);
    // Recreate chart with new colors if it exists
    if (bmiChart && !document.getElementById('chartModal').classList.contains('hidden')) {
        setTimeout(() => {
            createBMIChart();
        }, 100);
    }
};