var map = L.map("map").setView([41.0082, 28.9784], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(map);

var markersLayer = L.layerGroup().addTo(map);

var shelters = [];
var dataLoaded = false;
var currentLanguage = "tr";
var selectedDisaster = null;

var translations = {
  tr: {
    title: "En Yakın Toplanma Alanını Bul",
    subtitle: "Afet anında konumuna en yakın güvenli toplanma alanlarını görüntüle.",
    disasterTitle: "Afet Türü Seç",
    earthquakeBtn: "Deprem",
    floodBtn: "Sel",
    fireBtn: "Yangın",
    defaultAdvice: "Afet türü seçildiğinde özel yönlendirme burada görünecek.",
    earthquakeAdvice: "Deprem anında açık alanlara yönelin. Binalardan, camlardan ve elektrik direklerinden uzak durun.",
    floodAdvice: "Sel anında yüksek bölgelere çıkın. Su basmış yollardan ve alt geçitlerden uzak durun.",
    fireAdvice: "Yangın anında dumanın ters yönüne ilerleyin. Kapalı alanlarda yere yakın hareket edin.",
    placeholder: "Konum gir (örn: Pendik)",
    searchBtn: "Konum Ara",
    useLocationBtn: "Konumumu Kullan",
    startText: "Konum gir veya konum izni ver.",
    nearestTitle: "En Yakın 5 Toplanma Alanı",
    yourLocation: "Senin konumun",
    distance: "Mesafe",
    route: "Yol tarifi al",
    neighborhood: "Mahalle",
    area: "Alan",
    type: "Tür",
    noData: "Toplanma alanı verisi henüz yüklenmedi. Birkaç saniye sonra tekrar dene.",
    enterLocation: "Lütfen bir konum gir.",
    notFound: "Konum bulunamadı.",
    denied: "Konum izni verilmedi. Manuel konum girebilirsin.",
    notSupported: "Tarayıcın konum özelliğini desteklemiyor.",
    jsonError: "toplanma_alanlari.json yüklenemedi. Dosya adı ve Live Server kontrol edilmeli."
  },

  en: {
    title: "Find the Nearest Assembly Area",
    subtitle: "View the nearest safe assembly areas during a disaster.",
    disasterTitle: "Select Disaster Type",
    earthquakeBtn: "Earthquake",
    floodBtn: "Flood",
    fireBtn: "Fire",
    defaultAdvice: "Special guidance will appear here after selecting a disaster type.",
    earthquakeAdvice: "During an earthquake, move to open areas. Stay away from buildings, glass, and electric poles.",
    floodAdvice: "During a flood, move to higher ground. Avoid flooded roads and underpasses.",
    fireAdvice: "During a fire, move away from smoke. In closed areas, stay low to the ground.",
    placeholder: "Enter location (e.g. Pendik)",
    searchBtn: "Search Location",
    useLocationBtn: "Use My Location",
    startText: "Enter a location or allow location access.",
    nearestTitle: "Nearest 5 Assembly Areas",
    yourLocation: "Your location",
    distance: "Distance",
    route: "Get directions",
    neighborhood: "Neighborhood",
    area: "Area",
    type: "Type",
    noData: "Assembly area data has not loaded yet. Try again in a few seconds.",
    enterLocation: "Please enter a location.",
    notFound: "Location not found.",
    denied: "Location permission denied. You can enter location manually.",
    notSupported: "Your browser does not support location services.",
    jsonError: "toplanma_alanlari.json could not be loaded. Check the file name and Live Server."
  },

  ar: {
    title: "ابحث عن أقرب منطقة تجمع",
    subtitle: "اعرض أقرب مناطق التجمع الآمنة أثناء الكوارث.",
    disasterTitle: "اختر نوع الكارثة",
    earthquakeBtn: "زلزال",
    floodBtn: "فيضان",
    fireBtn: "حريق",
    defaultAdvice: "ستظهر الإرشادات الخاصة بعد اختيار نوع الكارثة.",
    earthquakeAdvice: "أثناء الزلزال، توجه إلى المناطق المفتوحة وابتعد عن المباني والزجاج وأعمدة الكهرباء.",
    floodAdvice: "أثناء الفيضان، انتقل إلى أماكن مرتفعة وتجنب الطرق المغمورة والأنفاق.",
    fireAdvice: "أثناء الحريق، ابتعد عن الدخان وتحرك قريبًا من الأرض في الأماكن المغلقة.",
    placeholder: "أدخل الموقع مثل Pendik",
    searchBtn: "بحث عن الموقع",
    useLocationBtn: "استخدم موقعي",
    startText: "أدخل موقعًا أو اسمح باستخدام الموقع.",
    nearestTitle: "أقرب 5 مناطق تجمع",
    yourLocation: "موقعك",
    distance: "المسافة",
    route: "احصل على الاتجاهات",
    neighborhood: "الحي",
    area: "المساحة",
    type: "النوع",
    noData: "لم يتم تحميل بيانات مناطق التجمع بعد. حاول مرة أخرى بعد ثوانٍ.",
    enterLocation: "يرجى إدخال موقع.",
    notFound: "لم يتم العثور على الموقع.",
    denied: "تم رفض إذن الموقع. يمكنك إدخال الموقع يدويًا.",
    notSupported: "متصفحك لا يدعم خدمات الموقع.",
    jsonError: "تعذر تحميل ملف البيانات. تحقق من الاسم و Live Server."
  },

  de: {
    title: "Nächstgelegenen Sammelplatz finden",
    subtitle: "Zeige die nächsten sicheren Sammelplätze im Katastrophenfall.",
    disasterTitle: "Katastrophenart auswählen",
    earthquakeBtn: "Erdbeben",
    floodBtn: "Überschwemmung",
    fireBtn: "Feuer",
    defaultAdvice: "Nach Auswahl der Katastrophenart erscheint hier eine Anleitung.",
    earthquakeAdvice: "Bei einem Erdbeben gehen Sie auf offene Flächen. Halten Sie Abstand zu Gebäuden, Glas und Strommasten.",
    floodAdvice: "Bei Überschwemmung gehen Sie in höher gelegene Bereiche. Meiden Sie überflutete Straßen und Unterführungen.",
    fireAdvice: "Bei Feuer bewegen Sie sich vom Rauch weg. In geschlossenen Räumen bleiben Sie bodennah.",
    placeholder: "Ort eingeben (z.B. Pendik)",
    searchBtn: "Ort suchen",
    useLocationBtn: "Meinen Standort nutzen",
    startText: "Ort eingeben oder Standortzugriff erlauben.",
    nearestTitle: "Die nächsten 5 Sammelplätze",
    yourLocation: "Ihr Standort",
    distance: "Entfernung",
    route: "Route anzeigen",
    neighborhood: "Stadtteil",
    area: "Fläche",
    type: "Typ",
    noData: "Daten wurden noch nicht geladen. Bitte in ein paar Sekunden erneut versuchen.",
    enterLocation: "Bitte geben Sie einen Ort ein.",
    notFound: "Ort nicht gefunden.",
    denied: "Standortberechtigung verweigert. Sie können den Ort manuell eingeben.",
    notSupported: "Ihr Browser unterstützt keine Standortdienste.",
    jsonError: "toplanma_alanlari.json konnte nicht geladen werden."
  },

  fr: {
    title: "Trouver la zone de rassemblement la plus proche",
    subtitle: "Affiche les zones de rassemblement sûres les plus proches en cas de catastrophe.",
    disasterTitle: "Choisir le type de catastrophe",
    earthquakeBtn: "Séisme",
    floodBtn: "Inondation",
    fireBtn: "Incendie",
    defaultAdvice: "Des conseils spécifiques apparaîtront ici après le choix du type de catastrophe.",
    earthquakeAdvice: "En cas de séisme, dirigez-vous vers un espace ouvert. Éloignez-vous des bâtiments, vitres et poteaux électriques.",
    floodAdvice: "En cas d’inondation, allez vers les zones élevées. Évitez les routes inondées et les passages souterrains.",
    fireAdvice: "En cas d’incendie, éloignez-vous de la fumée. Dans un espace fermé, restez près du sol.",
    placeholder: "Entrer un lieu (ex: Pendik)",
    searchBtn: "Rechercher",
    useLocationBtn: "Utiliser ma position",
    startText: "Entrez un lieu ou autorisez l’accès à la position.",
    nearestTitle: "Les 5 zones les plus proches",
    yourLocation: "Votre position",
    distance: "Distance",
    route: "Itinéraire",
    neighborhood: "Quartier",
    area: "Surface",
    type: "Type",
    noData: "Les données ne sont pas encore chargées. Réessayez dans quelques secondes.",
    enterLocation: "Veuillez entrer un lieu.",
    notFound: "Lieu introuvable.",
    denied: "Permission de localisation refusée. Vous pouvez entrer le lieu manuellement.",
    notSupported: "Votre navigateur ne prend pas en charge la localisation.",
    jsonError: "Impossible de charger toplanma_alanlari.json."
  },

  es: {
    title: "Encuentra el área de reunión más cercana",
    subtitle: "Muestra las áreas seguras más cercanas durante un desastre.",
    disasterTitle: "Selecciona el tipo de desastre",
    earthquakeBtn: "Terremoto",
    floodBtn: "Inundación",
    fireBtn: "Incendio",
    defaultAdvice: "La orientación especial aparecerá aquí después de seleccionar el tipo de desastre.",
    earthquakeAdvice: "Durante un terremoto, dirígete a áreas abiertas. Aléjate de edificios, cristales y postes eléctricos.",
    floodAdvice: "Durante una inundación, ve a zonas altas. Evita carreteras inundadas y pasos subterráneos.",
    fireAdvice: "Durante un incendio, aléjate del humo. En lugares cerrados, mantente cerca del suelo.",
    placeholder: "Introduce ubicación (ej: Pendik)",
    searchBtn: "Buscar ubicación",
    useLocationBtn: "Usar mi ubicación",
    startText: "Introduce una ubicación o permite el acceso a tu ubicación.",
    nearestTitle: "Las 5 áreas más cercanas",
    yourLocation: "Tu ubicación",
    distance: "Distancia",
    route: "Obtener ruta",
    neighborhood: "Barrio",
    area: "Área",
    type: "Tipo",
    noData: "Los datos aún no se han cargado. Inténtalo de nuevo en unos segundos.",
    enterLocation: "Por favor introduce una ubicación.",
    notFound: "Ubicación no encontrada.",
    denied: "Permiso de ubicación denegado. Puedes introducir la ubicación manualmente.",
    notSupported: "Tu navegador no admite servicios de ubicación.",
    jsonError: "No se pudo cargar toplanma_alanlari.json."
  },

  ru: {
    title: "Найти ближайшее место сбора",
    subtitle: "Показывает ближайшие безопасные места сбора во время бедствия.",
    disasterTitle: "Выберите тип бедствия",
    earthquakeBtn: "Землетрясение",
    floodBtn: "Наводнение",
    fireBtn: "Пожар",
    defaultAdvice: "После выбора типа бедствия здесь появятся рекомендации.",
    earthquakeAdvice: "При землетрясении идите на открытое место. Держитесь подальше от зданий, стекла и электростолбов.",
    floodAdvice: "При наводнении поднимайтесь на возвышенность. Избегайте затопленных дорог и подземных переходов.",
    fireAdvice: "При пожаре двигайтесь в сторону от дыма. В помещении держитесь ближе к полу.",
    placeholder: "Введите место (например: Pendik)",
    searchBtn: "Найти место",
    useLocationBtn: "Использовать моё местоположение",
    startText: "Введите место или разрешите доступ к местоположению.",
    nearestTitle: "5 ближайших мест сбора",
    yourLocation: "Ваше местоположение",
    distance: "Расстояние",
    route: "Построить маршрут",
    neighborhood: "Район",
    area: "Площадь",
    type: "Тип",
    noData: "Данные ещё не загружены. Повторите попытку через несколько секунд.",
    enterLocation: "Пожалуйста, введите место.",
    notFound: "Место не найдено.",
    denied: "Доступ к местоположению запрещён. Вы можете ввести место вручную.",
    notSupported: "Ваш браузер не поддерживает геолокацию.",
    jsonError: "Не удалось загрузить toplanma_alanlari.json."
  }
};

fetch("toplanma_alanlari.json")
  .then(res => {
    if (!res.ok) {
      throw new Error("JSON dosyası bulunamadı");
    }
    return res.json();
  })
  .then(data => {
    shelters = data
      .filter(item => item.lat && item.lng)
      .map(item => ({
        name: item.name || "Toplanma Alanı",
        lat: Number(item.lat),
        lng: Number(item.lng),
        neighborhood: item.neighborhood || "",
        area_m2: item.area_m2 || "",
        water: item.water || "",
        electricity: item.electricity || "",
        wc_sewerage: item.wc_sewerage || "",
        road_status: item.road_status || "",
        type: item.type || ""
      }));

    dataLoaded = true;
    console.log("Toplanma alanları yüklendi:", shelters);
  })
  .catch(error => {
    console.error("JSON yüklenemedi:", error);
    alert(translations[currentLanguage].jsonError);
  });

function changeLanguage(lang) {
  currentLanguage = lang;
  var t = translations[lang];

  document.documentElement.lang = lang;
  document.body.dir = lang === "ar" ? "rtl" : "ltr";

  document.getElementById("title").innerText = t.title;
  document.getElementById("subtitle").innerText = t.subtitle;
  document.getElementById("disasterTitle").innerText = t.disasterTitle;
  document.getElementById("earthquakeBtn").innerText = t.earthquakeBtn;
  document.getElementById("floodBtn").innerText = t.floodBtn;
  document.getElementById("fireBtn").innerText = t.fireBtn;
  document.getElementById("locationInput").placeholder = t.placeholder;
  document.getElementById("searchBtn").innerText = t.searchBtn;
  document.getElementById("useLocationBtn").innerText = t.useLocationBtn;

  var startText = document.getElementById("startText");
  if (startText) {
    startText.innerText = t.startText;
  }

  updateDisasterAdvice();
}

function selectDisaster(type) {
  selectedDisaster = type;

  document.getElementById("earthquakeBtn").classList.remove("active");
  document.getElementById("floodBtn").classList.remove("active");
  document.getElementById("fireBtn").classList.remove("active");

  if (type === "earthquake") {
    document.getElementById("earthquakeBtn").classList.add("active");
  } else if (type === "flood") {
    document.getElementById("floodBtn").classList.add("active");
  } else if (type === "fire") {
    document.getElementById("fireBtn").classList.add("active");
  }

  updateDisasterAdvice();
}

function updateDisasterAdvice() {
  var t = translations[currentLanguage];
  var advice = document.getElementById("disasterAdvice");

  if (selectedDisaster === "earthquake") {
    advice.innerText = t.earthquakeAdvice;
  } else if (selectedDisaster === "flood") {
    advice.innerText = t.floodAdvice;
  } else if (selectedDisaster === "fire") {
    advice.innerText = t.fireAdvice;
  } else {
    advice.innerText = t.defaultAdvice;
  }
}

function getDistance(lat1, lon1, lat2, lon2) {
  var R = 6371;

  var dLat = (lat2 - lat1) * Math.PI / 180;
  var dLon = (lon2 - lon1) * Math.PI / 180;

  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

function findNearest(userLat, userLon) {
  var t = translations[currentLanguage];

  if (!dataLoaded || shelters.length === 0) {
    alert(t.noData);
    return;
  }

  markersLayer.clearLayers();

  var results = shelters.map(s => ({
    ...s,
    distance: getDistance(userLat, userLon, s.lat, s.lng)
  }));

  results.sort((a, b) => a.distance - b.distance);

  var top5 = results.slice(0, 5);

  var resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = `<h3>${t.nearestTitle}</h3>`;

  L.marker([userLat, userLon])
    .addTo(markersLayer)
    .bindPopup(t.yourLocation)
    .openPopup();

  top5.forEach(r => {
    resultsDiv.innerHTML += `
      <div class="result-item">
        <b>${r.name}</b><br>
        ${r.neighborhood ? `${t.neighborhood}: ${r.neighborhood}<br>` : ""}
        ${r.area_m2 ? `${t.area}: ${r.area_m2} m²<br>` : ""}
        ${r.type ? `${t.type}: ${r.type}<br>` : ""}
        ${t.distance}: ${r.distance.toFixed(2)} km<br>
        <a href="https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}" target="_blank">
          ${t.route}
        </a>
      </div>
    `;

    L.marker([r.lat, r.lng])
      .addTo(markersLayer)
      .bindPopup(`
        <b>${r.name}</b><br>
        ${t.distance}: ${r.distance.toFixed(2)} km<br>
        ${r.neighborhood ? `${t.neighborhood}: ${r.neighborhood}<br>` : ""}
        ${r.area_m2 ? `${t.area}: ${r.area_m2} m²<br>` : ""}
        ${r.type ? `${t.type}: ${r.type}<br>` : ""}
        <a href="https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}" target="_blank">
          ${t.route}
        </a>
      `);
  });
}

function findLocation() {
  var t = translations[currentLanguage];
  var location = document.getElementById("locationInput").value.trim();

  if (location === "") {
    alert(t.enterLocation);
    return;
  }

  fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location + ", Türkiye")}`)
    .then(res => res.json())
    .then(data => {
      if (data.length === 0) {
        alert(t.notFound);
        return;
      }

      var lat = parseFloat(data[0].lat);
      var lon = parseFloat(data[0].lon);

      map.setView([lat, lon], 13);
      findNearest(lat, lon);
    })
    .catch(error => {
      console.error("Konum arama hatası:", error);
      alert(t.notFound);
    });
}

function getUserLocation() {
  var t = translations[currentLanguage];

  if (!navigator.geolocation) {
    alert(t.notSupported);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      var lat = position.coords.latitude;
      var lon = position.coords.longitude;

      map.setView([lat, lon], 13);
      findNearest(lat, lon);
    },
    () => {
      alert(t.denied);
    }
  );
}