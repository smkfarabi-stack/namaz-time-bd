// HumayMud Logic & Data

const scheduleData = {
    0: { 1: [319, 324, 401, 411, 723, 726, 946, 1047, 1125], 5: [321, 326, 402, 412, 725, 728, 949, 1049, 1128], 10: [322, 327, 403, 413, 727, 730, 953, 1053, 1131], 15: [323, 328, 403, 413, 729, 732, 956, 1056, 1133], 20: [323, 328, 403, 413, 730, 733, 960, 1060, 1136], 25: [322, 327, 401, 411, 731, 734, 963, 1063, 1140] },
    1: { 1: [321, 326, 399, 409, 733, 736, 968, 1068, 1144], 5: [319, 324, 397, 407, 733, 736, 971, 1071, 1146], 10: [317, 322, 394, 404, 733, 736, 974, 1074, 1149], 15: [314, 319, 391, 401, 733, 736, 976, 1077, 1151], 20: [311, 316, 388, 398, 733, 736, 979, 1080, 1154], 25: [307, 312, 384, 394, 732, 735, 981, 1083, 1157] },
    2: { 1: [304, 309, 380, 390, 731, 734, 982, 1085, 1158], 5: [301, 306, 377, 387, 731, 734, 984, 1086, 1159], 10: [296, 301, 372, 382, 730, 733, 985, 1089, 1162], 15: [291, 296, 367, 377, 728, 731, 986, 1091, 1164], 20: [286, 291, 363, 373, 727, 730, 987, 1093, 1166], 25: [281, 286, 357, 367, 725, 728, 988, 1095, 1168] },
    3: { 1: [272, 277, 350, 360, 723, 726, 989, 1098, 1173], 5: [267, 272, 346, 356, 722, 725, 989, 1100, 1175], 10: [263, 268, 341, 351, 720, 723, 990, 1102, 1177], 15: [257, 262, 337, 347, 719, 722, 990, 1104, 1180], 20: [252, 257, 333, 343, 718, 721, 990, 1106, 1183], 25: [248, 253, 328, 338, 717, 720, 991, 1108, 1186] },
    4: { 1: [242, 247, 324, 334, 716, 719, 991, 1111, 1190], 5: [237, 242, 321, 331, 716, 719, 991, 1113, 1193], 10: [233, 238, 318, 328, 715, 718, 992, 1115, 1197], 15: [230, 235, 316, 326, 715, 718, 992, 1117, 1200], 20: [227, 232, 313, 323, 715, 718, 993, 1120, 1203], 25: [225, 230, 312, 322, 716, 719, 994, 1122, 1206] },
    5: { 1: [222, 227, 310, 320, 717, 720, 995, 1126, 1211], 5: [222, 227, 310, 320, 717, 720, 996, 1127, 1212], 10: [221, 226, 310, 320, 718, 721, 997, 1129, 1215], 15: [221, 226, 310, 320, 719, 722, 998, 1131, 1217], 20: [221, 226, 311, 321, 720, 723, 1000, 1132, 1218], 25: [222, 227, 312, 322, 721, 724, 1001, 1133, 1220] },
    6: { 1: [225, 230, 314, 324, 723, 726, 1002, 1134, 1220], 5: [227, 232, 315, 325, 724, 727, 1002, 1134, 1220], 10: [229, 234, 318, 328, 724, 727, 1003, 1133, 1218], 15: [232, 237, 319, 329, 725, 728, 1003, 1133, 1217], 20: [235, 240, 322, 332, 725, 728, 1003, 1131, 1214], 25: [239, 244, 324, 334, 725, 728, 1003, 1129, 1211] },
    7: { 1: [243, 248, 327, 337, 725, 728, 1002, 1125, 1205], 5: [246, 251, 329, 339, 725, 728, 1001, 1122, 1202], 10: [249, 254, 331, 341, 724, 727, 1000, 1119, 1198], 15: [252, 257, 333, 343, 723, 726, 998, 1115, 1193], 20: [255, 260, 335, 345, 722, 725, 996, 1111, 1188], 25: [258, 263, 337, 347, 721, 724, 993, 1107, 1183] },
    8: { 1: [261, 266, 339, 349, 719, 722, 989, 1100, 1175], 5: [263, 268, 341, 351, 717, 720, 986, 1096, 1171], 10: [265, 270, 342, 352, 716, 719, 983, 1091, 1165], 15: [267, 272, 344, 354, 714, 717, 979, 1086, 1160], 20: [270, 275, 346, 356, 712, 715, 975, 1080, 1154], 25: [271, 276, 347, 357, 710, 713, 971, 1076, 1149] },
    9: { 1: [274, 279, 349, 359, 708, 711, 966, 1069, 1142], 5: [275, 280, 351, 361, 707, 710, 963, 1065, 1138], 10: [277, 282, 353, 363, 706, 709, 959, 1061, 1134], 15: [279, 284, 356, 366, 705, 708, 955, 1056, 1130], 20: [281, 286, 358, 368, 704, 707, 951, 1052, 1126], 25: [283, 288, 360, 370, 703, 706, 948, 1048, 1122] },
    10: { 1: [286, 291, 364, 374, 702, 705, 943, 1043, 1118], 5: [288, 293, 366, 376, 702, 705, 941, 1041, 1116], 10: [291, 296, 370, 380, 703, 706, 939, 1038, 1114], 15: [294, 299, 373, 383, 704, 707, 937, 1036, 1112], 20: [297, 302, 376, 386, 704, 707, 936, 1035, 1111], 25: [300, 305, 380, 390, 706, 709, 935, 1034, 1111] },
    11: { 1: [303, 308, 384, 394, 708, 711, 935, 1034, 1112], 5: [306, 311, 387, 397, 710, 713, 935, 1034, 1113], 10: [309, 314, 390, 400, 712, 715, 936, 1035, 1114], 15: [312, 317, 393, 403, 714, 717, 938, 1037, 1116], 20: [314, 319, 396, 406, 716, 719, 940, 1039, 1118], 25: [317, 322, 398, 408, 719, 722, 942, 1042, 1121] }
};

const prayerNames = [
    "Sehri End (শেষ)", "Fajr Start (শুরু)", "Sunrise (সূর্যোদয়)", "Ishraq (এশরাক)", "Midday (মধ্যাহ্ন)", 
    "Zuhr Start (জোহর)", "Asr Start (আছর)", "Maghrib (ইফতার)", "Isha Start (এশা)"
];

const sunIndices = [2, 7]; // Sunrise & Maghrib are dynamic

// Helper: Convert minutes to 12hr Time string
function minsToTimeStr(mins) {
    let h = Math.floor(mins / 60);
    let m = Math.floor(mins % 60);
    let ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12; 
    m = m < 10 ? '0'+m : m;
    return `${h}:${m} ${ampm}`;
}

// Helper: Interpolate values
function interpolate(y1, y2, x1, x2, x) {
    return y1 + (x - x1) * (y2 - y1) / (x2 - x1);
}

// --- CORE LOGIC: Get Times for a Specific Date ---
function getPrayerTimesForDate(dateObj, districtOffset) {
    const month = dateObj.getMonth();
    const day = dateObj.getDate();

    // Reference Points
    const points = [1, 5, 10, 15, 20, 25];
    
    // 1. Determine Static Block Date
    let blockDate = 1;
    if (day >= 25) blockDate = 25;
    else {
        for (let i = 0; i < points.length; i++) {
            if (day >= points[i]) blockDate = points[i];
        }
    }

    // 2. Determine Interpolation Points (For Sun Times)
    let p1 = blockDate;
    let p2 = 25; // fallback
    
    if (day >= 25) {
        p1 = 20; p2 = 25; // Extrapolation based on last slope
    } else {
        let idx = points.indexOf(blockDate);
        if (idx < points.length - 1) {
            p2 = points[idx + 1];
        }
    }

    // Retrieve Data
    const baseTimesBlock = scheduleData[month][blockDate]; 
    const times1 = scheduleData[month][p1];
    const times2 = scheduleData[month][p2];

    let calculatedTimes = [];

    for (let i = 0; i < 9; i++) {
        let val;
        if (sunIndices.includes(i)) {
            // Dynamic Sun Times
            let t1 = times1[i];
            let t2 = times2[i];
            val = interpolate(t1, t2, p1, p2, day);
        } else {
            // Static Block Times
            val = baseTimesBlock[i];
        }
        calculatedTimes.push(val + districtOffset);
    }
    return calculatedTimes;
}

// --- LOGIC: Determine "Current Status" Period ---
function updateCurrentStatus(districtOffset) {
    const now = new Date();
    // Get schedule for TODAY (Real-time), not the picker date
    const todayTimes = getPrayerTimesForDate(now, districtOffset);
    const currentMins = now.getHours() * 60 + now.getMinutes();
    
    // Indices:
    // 0: SehriEnd, 1: FajrStart, 2: Sunrise, 3: Ishraq, 4: Midday, 
    // 5: Zuhr, 6: Asr, 7: Maghrib, 8: Isha

    let status = "";

    if (currentMins < todayTimes[0]) {
        status = "Tahajjud / Sehri Time";
    } else if (currentMins < todayTimes[1]) {
        status = "Waiting for Fajr";
    } else if (currentMins < todayTimes[2]) {
        status = "Fajr Time";
    } else if (currentMins < todayTimes[3]) {
        status = "Forbidden Time (Sunrise)";
    } else if (currentMins < todayTimes[4]) {
        status = "Ishraq / Chasht Time";
    } else if (currentMins < todayTimes[5]) {
        status = "Forbidden Time (Zawal)";
    } else if (currentMins < todayTimes[6]) {
        status = "Zuhr Time";
    } else if (currentMins < todayTimes[7]) {
        status = "Asr Time";
    } else if (currentMins < todayTimes[8]) {
        status = "Maghrib Time";
    } else {
        status = "Isha Time";
    }

    document.getElementById('currentPeriodText').innerText = status;
}

// --- MAIN: Triggered by Button ---
function updateUI() {
    const dateInput = document.getElementById('datePicker').value;
    const districtOffset = parseInt(document.getElementById('districtPicker').value);

    if (!dateInput) return;

    // 1. Update List (Based on selected date)
    const dateObj = new Date(dateInput);
    const times = getPrayerTimesForDate(dateObj, districtOffset);
    
    // Format Header Date
    const dd = String(dateObj.getDate()).padStart(2, '0');
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const yy = String(dateObj.getFullYear()).slice(-2);
    document.getElementById('displayDate').innerText = `${dd}/${mm}/${yy}`;
    
    displayCards(times);

    // 2. Update Status (Based on REAL TIME + Selected Location)
    updateCurrentStatus(districtOffset);
}

// --- RENDER: Display Cards ---
function displayCards(times) {
    const container = document.getElementById('resultsArea');
    container.innerHTML = '';

    times.forEach((time, index) => {
        const card = document.createElement('div');
        card.className = 'time-card';
        
        if (sunIndices.includes(index)) {
            card.classList.add('dynamic');
        }

        const label = document.createElement('div');
        label.className = 'card-label';
        label.innerText = prayerNames[index];

        const timeVal = document.createElement('div');
        timeVal.className = 'card-time';
        timeVal.innerText = minsToTimeStr(time);

        if (sunIndices.includes(index)) {
            const icon = document.createElement('span');
            icon.className = 'dynamic-icon';
            icon.innerText = "☀ Daily Change";
            card.appendChild(icon);
        }

        card.appendChild(label);
        card.appendChild(timeVal);
        container.appendChild(card);
    });
}

// Initial Run
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('datePicker').valueAsDate = new Date();
    updateUI();
});