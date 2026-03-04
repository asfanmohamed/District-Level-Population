// ========== OFFICIAL SRI LANKA 25 DISTRICTS (PCODE + NAME) ==========
const OFFICIAL_DISTRICTS = {
    'LK11': 'Colombo', 'LK12': 'Gampaha', 'LK13': 'Kalutara',
    'LK21': 'Kandy', 'LK22': 'Matale', 'LK23': 'Nuwara Eliya',
    'LK31': 'Galle', 'LK32': 'Matara', 'LK33': 'Hambantota',
    'LK41': 'Jaffna', 'LK42': 'Kilinochchi', 'LK43': 'Mannar',
    'LK44': 'Mullaitivu', 'LK45': 'Vavuniya',
    'LK51': 'Batticaloa', 'LK52': 'Ampara', 'LK53': 'Trincomalee',
    'LK61': 'Kurunegala', 'LK62': 'Puttalam',
    'LK71': 'Anuradhapura', 'LK72': 'Polonnaruwa',
    'LK81': 'Badulla', 'LK82': 'Monaragala',
    'LK91': 'Ratnapura', 'LK92': 'Kegalle'
};
const VALID_PCODES = new Set(Object.keys(OFFICIAL_DISTRICTS));

// ========== REAL POPULATION DATA 2014–2024 (in thousands, from PDF) ==========
const POP_DATA = {
    'Colombo': { 2014: { total:2353, male:1155, female:1198 }, 2015: { total:2367, male:1161, female:1206 }, 2016: { total:2387, male:1171, female:1216 }, 2017: { total:2407, male:1181, female:1226 }, 2018: { total:2439, male:1197, female:1242 }, 2019: { total:2448, male:1201, female:1247 }, 2020: { total:2455, male:1205, female:1250 }, 2021: { total:2480, male:1217, female:1263 }, 2022: { total:2478, male:1216, female:1262 }, 2023: { total:2460, male:1207, female:1253 }, 2024: { total:2446, male:1200, female:1246 } },
    'Gampaha': { 2014: { total:2339, male:1133, female:1206 }, 2015: { total:2355, male:1141, female:1214 }, 2016: { total:2373, male:1150, female:1223 }, 2017: { total:2394, male:1160, female:1234 }, 2018: { total:2409, male:1167, female:1242 }, 2019: { total:2417, male:1171, female:1246 }, 2020: { total:2423, male:1174, female:1249 }, 2021: { total:2443, male:1184, female:1259 }, 2022: { total:2439, male:1182, female:1257 }, 2023: { total:2421, male:1173, female:1248 }, 2024: { total:2402, male:1164, female:1238 } },
    'Kalutara': { 2014: { total:1242, male:601, female:641 }, 2015: { total:1252, male:606, female:646 }, 2016: { total:1263, male:611, female:652 }, 2017: { total:1275, male:617, female:658 }, 2018: { total:1281, male:620, female:661 }, 2019: { total:1284, male:621, female:663 }, 2020: { total:1287, male:623, female:664 }, 2021: { total:1296, male:627, female:669 }, 2022: { total:1292, male:625, female:667 }, 2023: { total:1279, male:619, female:660 }, 2024: { total:1267, male:613, female:654 } },
    'Kandy': { 2014: { total:1404, male:669, female:735 }, 2015: { total:1417, male:676, female:741 }, 2016: { total:1434, male:684, female:750 }, 2017: { total:1453, male:693, female:760 }, 2018: { total:1468, male:700, female:768 }, 2019: { total:1476, male:704, female:772 }, 2020: { total:1483, male:707, female:776 }, 2021: { total:1501, male:716, female:785 }, 2022: { total:1499, male:715, female:784 }, 2023: { total:1482, male:707, female:775 }, 2024: { total:1471, male:701, female:770 } },
    'Matale': { 2014: { total:496, male:239, female:257 }, 2015: { total:501, male:242, female:259 }, 2016: { total:508, male:245, female:263 }, 2017: { total:514, male:248, female:266 }, 2018: { total:519, male:250, female:269 }, 2019: { total:522, male:252, female:270 }, 2020: { total:525, male:253, female:272 }, 2021: { total:530, male:256, female:274 }, 2022: { total:530, male:256, female:274 }, 2023: { total:525, male:253, female:272 }, 2024: { total:520, male:251, female:269 } },
    'Nuwara Eliya': { 2014: { total:733, male:351, female:382 }, 2015: { total:741, male:354, female:387 }, 2016: { total:749, male:358, female:391 }, 2017: { total:757, male:362, female:395 }, 2018: { total:763, male:365, female:398 }, 2019: { total:768, male:367, female:401 }, 2020: { total:773, male:370, female:403 }, 2021: { total:780, male:373, female:407 }, 2022: { total:783, male:374, female:409 }, 2023: { total:781, male:373, female:408 }, 2024: { total:779, male:373, female:406 } },
    'Galle': { 2014: { total:1083, male:519, female:564 }, 2015: { total:1092, male:524, female:568 }, 2016: { total:1104, male:529, female:575 }, 2017: { total:1116, male:535, female:581 }, 2018: { total:1124, male:539, female:585 }, 2019: { total:1130, male:542, female:588 }, 2020: { total:1135, male:544, female:591 }, 2021: { total:1147, male:550, female:597 }, 2022: { total:1147, male:550, female:597 }, 2023: { total:1139, male:546, female:593 }, 2024: { total:1130, male:542, female:588 } },
    'Matara': { 2014: { total:832, male:398, female:434 }, 2015: { total:840, male:402, female:438 }, 2016: { total:848, male:406, female:442 }, 2017: { total:856, male:410, female:446 }, 2018: { total:858, male:411, female:447 }, 2019: { total:863, male:413, female:450 }, 2020: { total:866, male:415, female:451 }, 2021: { total:873, male:418, female:455 }, 2022: { total:874, male:419, female:455 }, 2023: { total:869, male:416, female:453 }, 2024: { total:865, male:414, female:451 } },
    'Hambantota': { 2014: { total:618, male:304, female:314 }, 2015: { total:625, male:307, female:318 }, 2016: { total:634, male:311, female:323 }, 2017: { total:643, male:316, female:327 }, 2018: { total:655, male:322, female:333 }, 2019: { total:661, male:325, female:336 }, 2020: { total:668, male:328, female:340 }, 2021: { total:676, male:332, female:344 }, 2022: { total:681, male:335, female:346 }, 2023: { total:680, male:334, female:346 }, 2024: { total:680, male:334, female:346 } },
    'Jaffna': { 2014: { total:593, male:278, female:315 }, 2015: { total:596, male:280, female:316 }, 2016: { total:600, male:282, female:318 }, 2017: { total:605, male:284, female:321 }, 2018: { total:613, male:288, female:325 }, 2019: { total:617, male:290, female:327 }, 2020: { total:621, male:292, female:329 }, 2021: { total:626, male:294, female:332 }, 2022: { total:629, male:295, female:334 }, 2023: { total:628, male:295, female:333 }, 2024: { total:629, male:295, female:334 } },
    'Kilinochchi': { 2014: { total:118, male:58, female:60 }, 2015: { total:119, male:58, female:61 }, 2016: { total:120, male:59, female:61 }, 2017: { total:122, male:60, female:62 }, 2018: { total:126, male:62, female:64 }, 2019: { total:129, male:63, female:66 }, 2020: { total:130, male:64, female:66 }, 2021: { total:133, male:65, female:68 }, 2022: { total:135, male:66, female:69 }, 2023: { total:136, male:67, female:69 }, 2024: { total:138, male:68, female:70 } },
    'Mannar': { 2014: { total:102, male:51, female:51 }, 2015: { total:103, male:52, female:51 }, 2016: { total:105, male:53, female:52 }, 2017: { total:106, male:53, female:53 }, 2018: { total:109, male:55, female:54 }, 2019: { total:111, male:56, female:55 }, 2020: { total:112, male:56, female:56 }, 2021: { total:114, male:57, female:57 }, 2022: { total:115, male:58, female:57 }, 2023: { total:116, male:58, female:58 }, 2024: { total:117, male:59, female:58 } },
    'Vavuniya': { 2014: { total:178, male:88, female:90 }, 2015: { total:181, male:89, female:92 }, 2016: { total:183, male:90, female:93 }, 2017: { total:187, male:92, female:95 }, 2018: { total:187, male:92, female:95 }, 2019: { total:189, male:93, female:96 }, 2020: { total:191, male:94, female:97 }, 2021: { total:194, male:95, female:99 }, 2022: { total:195, male:96, female:99 }, 2023: { total:196, male:96, female:100 }, 2024: { total:197, male:97, female:100 } },
    'Mullaitivu': { 2014: { total:95, male:47, female:48 }, 2015: { total:96, male:48, female:48 }, 2016: { total:97, male:48, female:49 }, 2017: { total:98, male:49, female:49 }, 2018: { total:96, male:48, female:48 }, 2019: { total:97, male:48, female:49 }, 2020: { total:98, male:49, female:49 }, 2021: { total:98, male:49, female:49 }, 2022: { total:99, male:50, female:49 }, 2023: { total:99, male:50, female:49 }, 2024: { total:100, male:50, female:50 } },
    'Batticaloa': { 2014: { total:535, male:255, female:280 }, 2015: { total:541, male:258, female:283 }, 2016: { total:551, male:262, female:289 }, 2017: { total:561, male:267, female:294 }, 2018: { total:570, male:271, female:299 }, 2019: { total:575, male:274, female:301 }, 2020: { total:579, male:276, female:303 }, 2021: { total:590, male:281, female:309 }, 2022: { total:590, male:281, female:309 }, 2023: { total:582, male:277, female:305 }, 2024: { total:577, male:275, female:302 } },
    'Ampara': { 2014: { total:666, male:322, female:344 }, 2015: { total:674, male:326, female:348 }, 2016: { total:686, male:332, female:354 }, 2017: { total:700, male:339, female:361 }, 2018: { total:719, male:348, female:371 }, 2019: { total:728, male:352, female:376 }, 2020: { total:736, male:356, female:380 }, 2021: { total:752, male:364, female:388 }, 2022: { total:754, male:365, female:389 }, 2023: { total:749, male:363, female:386 }, 2024: { total:746, male:361, female:385 } },
    'Trincomalee': { 2014: { total:391, male:193, female:198 }, 2015: { total:396, male:196, female:200 }, 2016: { total:404, male:200, female:204 }, 2017: { total:411, male:203, female:208 }, 2018: { total:421, male:208, female:213 }, 2019: { total:426, male:210, female:216 }, 2020: { total:431, male:213, female:218 }, 2021: { total:441, male:218, female:223 }, 2022: { total:444, male:219, female:225 }, 2023: { total:443, male:219, female:224 }, 2024: { total:442, male:218, female:224 } },
    'Kurunegala': { 2014: { total:1647, male:791, female:856 }, 2015: { total:1661, male:798, female:863 }, 2016: { total:1680, male:807, female:873 }, 2017: { total:1699, male:816, female:883 }, 2018: { total:1711, male:822, female:889 }, 2019: { total:1719, male:826, female:893 }, 2020: { total:1726, male:829, female:897 }, 2021: { total:1743, male:837, female:906 }, 2022: { total:1742, male:837, female:905 }, 2023: { total:1727, male:829, female:898 }, 2024: { total:1712, male:822, female:890 } },
    'Puttalam': { 2014: { total:778, male:377, female:401 }, 2015: { total:786, male:380, female:406 }, 2016: { total:797, male:386, female:411 }, 2017: { total:810, male:392, female:418 }, 2018: { total:825, male:399, female:426 }, 2019: { total:832, male:403, female:429 }, 2020: { total:837, male:405, female:432 }, 2021: { total:849, male:411, female:438 }, 2022: { total:850, male:411, female:439 }, 2023: { total:845, male:409, female:436 }, 2024: { total:839, male:406, female:433 } },
    'Anuradhapura': { 2014: { total:886, male:433, female:453 }, 2015: { total:896, male:437, female:459 }, 2016: { total:909, male:444, female:465 }, 2017: { total:922, male:450, female:472 }, 2018: { total:930, male:454, female:476 }, 2019: { total:937, male:457, female:480 }, 2020: { total:943, male:460, female:483 }, 2021: { total:954, male:466, female:488 }, 2022: { total:957, male:467, female:490 }, 2023: { total:950, male:464, female:486 }, 2024: { total:944, male:461, female:483 } },
    'Polonnaruwa': { 2014: { total:416, male:206, female:210 }, 2015: { total:422, male:209, female:213 }, 2016: { total:428, male:212, female:216 }, 2017: { total:433, male:214, female:219 }, 2018: { total:436, male:216, female:220 }, 2019: { total:440, male:218, female:222 }, 2020: { total:443, male:219, female:224 }, 2021: { total:448, male:221, female:227 }, 2022: { total:449, male:222, female:227 }, 2023: { total:445, male:220, female:225 }, 2024: { total:442, male:219, female:223 } },
    'Badulla': { 2014: { total:836, male:402, female:434 }, 2015: { total:846, male:407, female:439 }, 2016: { total:857, male:412, female:445 }, 2017: { total:868, male:417, female:451 }, 2018: { total:873, male:420, female:453 }, 2019: { total:880, male:423, female:457 }, 2020: { total:886, male:426, female:460 }, 2021: { total:895, male:430, female:465 }, 2022: { total:899, male:432, female:467 }, 2023: { total:896, male:431, female:465 }, 2024: { total:895, male:430, female:465 } },
    'Monaragala': { 2014: { total:467, male:232, female:235 }, 2015: { total:475, male:236, female:239 }, 2016: { total:483, male:240, female:243 }, 2017: { total:489, male:243, female:246 }, 2018: { total:491, male:244, female:247 }, 2019: { total:496, male:247, female:249 }, 2020: { total:501, male:249, female:252 }, 2021: { total:505, male:251, female:254 }, 2022: { total:509, male:253, female:256 }, 2023: { total:509, male:253, female:256 }, 2024: { total:509, male:253, female:256 } },
    'Ratnapura': { 2014: { total:1114, male:549, female:565 }, 2015: { total:1125, male:555, female:570 }, 2016: { total:1138, male:561, female:577 }, 2017: { total:1148, male:566, female:582 }, 2018: { total:1163, male:573, female:590 }, 2019: { total:1171, male:577, female:594 }, 2020: { total:1179, male:581, female:598 }, 2021: { total:1190, male:587, female:603 }, 2022: { total:1193, male:588, female:605 }, 2023: { total:1188, male:586, female:602 }, 2024: { total:1183, male:583, female:600 } },
    'Kegalle': { 2014: { total:856, male:408, female:448 }, 2015: { total:863, male:411, female:452 }, 2016: { total:871, male:415, female:456 }, 2017: { total:879, male:419, female:460 }, 2018: { total:884, male:421, female:463 }, 2019: { total:887, male:423, female:464 }, 2020: { total:891, male:425, female:466 }, 2021: { total:898, male:428, female:470 }, 2022: { total:898, male:428, female:470 }, 2023: { total:892, male:425, female:467 }, 2024: { total:886, male:422, female:464 } }
};

// ========== GLOBAL VARIABLES ==========
let districts = [];
let nameByPcode = {};
let currentYear = 2024;
let geoJsonLayer, map, chart;

// ========== LOAD GEOJSON ==========
fetch('District_geo.json')
    .then(response => {
        if (!response.ok) throw new Error('District_geo.json not found');
        return response.json();
    })
    .then(geojson => {
        initializeMap(geojson);
        processDistricts(geojson);
        setupControls();
        updateDistrictInfo(null);
    })
    .catch(error => {
        document.body.innerHTML = `<div style="padding:3rem; background:#fee; color:#a00; font-family:Inter;">
            <h2>❌ error loading GeoJSON</h2><p>${error.message}<br>place <code>District_geo.json</code> in root.</p></div>`;
    });

function initializeMap(geojson) {
    map = L.map('map').setView([7.8731, 80.7718], 7);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>'
    }).addTo(map);
}

function processDistricts(geojson) {
    districts = [];
    nameByPcode = { ...OFFICIAL_DISTRICTS };
    const keptFeatures = [];

    geojson.features.forEach(feat => {
        let props = feat.properties;
        let pcode = props.ADM2_PCODE ? props.ADM2_PCODE.trim().toUpperCase() : '';
        if (!VALID_PCODES.has(pcode)) return;

        let name = OFFICIAL_DISTRICTS[pcode];
        let area = props.Shape_Area || 0.01;

        if (!POP_DATA[name]) {
            console.warn(`No population data for ${name}, using zero.`);
            return;
        }

        districts.push({
            name, pcode, area,
            population: POP_DATA[name],
            feature: feat
        });
        keptFeatures.push(feat);
    });

    const filteredGeoJson = { type: 'FeatureCollection', features: keptFeatures };
    if (geoJsonLayer) map.removeLayer(geoJsonLayer);
    geoJsonLayer = L.geoJSON(filteredGeoJson, {
        style: styleFeature,
        onEachFeature: onEachFeature
    }).addTo(map);

    updateLegend();
    updateChart(currentYear);
}

function getTotalPop(district) {
    return district.population[currentYear]?.total || 0;
}
function getMalePop(district) {
    return district.population[currentYear]?.male || 0;
}
function getFemalePop(district) {
    return district.population[currentYear]?.female || 0;
}

function getColor(pop, year) {
    const allPops = districts.map(d => getTotalPop(d));
    const min = Math.min(...allPops), max = Math.max(...allPops);
    const norm = (pop - min) / (max - min || 1);
    return `rgb(${225 - 150 * norm}, ${225 - 150 * norm}, 255)`;
}

function styleFeature(feature) {
    const pcode = feature.properties.ADM2_PCODE.trim().toUpperCase();
    const district = districts.find(d => d.pcode === pcode);
    let pop = district ? getTotalPop(district) : 500;
    return {
        fillColor: getColor(pop, currentYear),
        weight: 0.9,
        color: '#2b4c6e',
        fillOpacity: 0.85,
        opacity: 0.9
    };
}

function onEachFeature(feature, layer) {
    const pcode = feature.properties.ADM2_PCODE.trim().toUpperCase();
    const district = districts.find(d => d.pcode === pcode);
    if (!district) return;

    const total = getTotalPop(district) * 1000;
    const male = getMalePop(district) * 1000;
    const female = getFemalePop(district) * 1000;

    layer.bindPopup(`
        <b>${district.name}</b><br>
        total: ${total.toLocaleString()}<br>
        ♂ male: ${male.toLocaleString()}<br>
        ♀ female: ${female.toLocaleString()}
    `);

    layer.on('click', () => updateDistrictInfo(district));
}

function updateDistrictInfo(district) {
    const infoDiv = document.getElementById('districtInfo');
    if (!district) {
        infoDiv.innerHTML = `
            <p style="color:#6a8aaa; font-style:italic; margin-bottom:0.5rem;">click any district on map</p>
            <div class="district-name">—</div>
            <div><span class="district-pop">0</span></div>
            <div class="gender-row"><span class="gender-male">♂ male: —</span><span class="gender-female">♀ female: —</span></div>
            <div class="district-meta"><span>area °²</span><span>—</span></div>
        `;
        return;
    }

    const total = getTotalPop(district) * 1000;
    const male = getMalePop(district) * 1000;
    const female = getFemalePop(district) * 1000;
    const areaSqKm = (district.area * 10000).toFixed(2);

    infoDiv.innerHTML = `
        <div class="district-name">${district.name}</div>
        <div><span class="district-pop">${total.toLocaleString()}</span></div>
        <div class="gender-row">
            <span class="gender-male">♂ male: ${male.toLocaleString()}</span>
            <span class="gender-female">♀ female: ${female.toLocaleString()}</span>
        </div>
        <div class="district-meta">
            <span>⏺ area (km²) <span style="font-weight:600;">${areaSqKm}</span></span>
            <span class="badge">${district.pcode}</span>
        </div>
    `;
}

function updateLegend() {
    const legDiv = document.getElementById('legend');
    const fixedValues = [100, 569.2, 1038.4, 1507.6, 1976.8, 2446];
    legDiv.innerHTML = '';
    fixedValues.forEach(val => {
        let color = getColor(val, currentYear);
        legDiv.innerHTML += `
            <div class="legend-item">
                <div class="legend-color" style="background:${color};"></div>
                <div>${(val * 1000).toLocaleString()}</div>
            </div>
        `;
    });
}

function updateChart(year) {
    const sorted = [...districts].sort((a, b) => getTotalPop(b) - getTotalPop(a)).slice(0, 10);
    const labels = sorted.map(d => d.name);
    const data = sorted.map(d => getTotalPop(d) * 1000);

    if (chart) chart.destroy();
    chart = new Chart(document.getElementById('popChart'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: `Population ${year}`,
                data: data,
                backgroundColor: '#3679b5',
                borderRadius: 6,
                barPercentage: 0.7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { 
                legend: { display: false },
                tooltip: { callbacks: { label: ctx => (ctx.raw / 1e6).toFixed(2) + ' million' } }
            },
            scales: { 
                y: { 
                    ticks: { callback: v => (v / 1e6).toFixed(1) + 'M', color: '#1f4a6e' },
                    grid: { color: '#d5e3ef' }
                },
                x: { ticks: { maxRotation: 20, color: '#1f4a6e' } }
            }
        }
    });
}

function setupControls() {
    document.getElementById('yearRange').addEventListener('input', e => {
        currentYear = parseInt(e.target.value);
        document.getElementById('yearDisplay').innerText = currentYear;
        geoJsonLayer.setStyle(styleFeature);
        updateLegend();
        updateChart(currentYear);

        const nameElem = document.querySelector('#districtInfo .district-name');
        if (nameElem && nameElem.innerText !== '—') {
            const activeName = nameElem.innerText;
            const district = districts.find(d => d.name === activeName);
            if (district) updateDistrictInfo(district);
        }
    });
}