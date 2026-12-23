const prizes = [
  {
    day: 7,
    title: "Скин специально для тебя!",
    image: "gifts/kessev-scr.png",
    link: "gifts/kessev.png",
    btnText: "Скачать скин",
    download: true
  },
  {
    day: 8,
    title: "Парные аватарки",
    images: [
      "gifts/p1.png",
      "gifts/p2.png",
      "gifts/p3.png",
      "gifts/p4.png"
    ],
    text: "Я подобрал нам парные авы, давай их поставим?"
  },
  {
    day: 9,
    title: "Ключи и сосиски",
    image: "gifts/pokras.png",
    text: "Проверь личный кабинет в пепе"
  },
  {
    day: 10,
    title: "Старый дом!",
    image: "gifts/geoda.png",
    text: "По-моему геода упала прямо в озеро(МП1, наша территория)"
  },
  {
    day: 11,
    title: "Помнишь тот день?",
    image: "gifts/lenin.png",
    text: "Я как Ленин, но мне 13. Я как маленький Ленин. Я очень быстрый и накачанный, как Ленин. У меня Ленина волосы, мышцы, пресс, как у Ленина, и вообще я уже устал от этой суеты, но при этом готов к революции на перемене."
  },
  {
    day: 12,
    title: "НЕ СМЕЙСЯ ПОЖАЛУЙСТА",
    image: "gifts/kiraivietnamlimon.png",
    text: "Я ЛЮБЛЮ НАШУ СЕМЬЮ"
  },
  {
    day: 13,
    title: "РЕШАААЙ МАТЕМАТИКУ",
    image: "gifts/Reshai.png"
  },
  {
    day: 14,
    title: "Для тебя 🤍",
    text: `Ками, ты мне очень дорога, я тебя очень люблю. Ты мне очень близка, и я рад этому. Ты так прекрасна, всегда самая чудесная, самая-самая, я очень тобой дорожу. Мне правда радостно знать, что мы с тобой рядом, я всегда буду с тобой, не брошу тебя никогда.

За всё время нашего общения я понял, насколько ты для меня важна и дорога, я не хочу тебя терять. Ты для меня самый близкий и самый любимый человек. Мне очень нравится твоя искренность, то, какая ты на самом деле. Ты прекрасна, поистине прекрасна, самая замечательная девушка в мире, ты просто девушка и жена мечты, я безумно счастлив нашему общению.

Когда мы сидим вместе, я чувствую себя очень хорошо. Когда ты мне что-то рассказываешь, мне очень интересно тебя слушать, слышать твой чудесный голос и слушать твои самые интересные рассказы. Мне очень нравится сидеть с тобой, обсуждать что-либо, ты очень мудрая. Я бесконечно счастлив быть рядом. Кис, ты действительно очень хороший человек, и я рад нашему знакомству.`
  },
  
  {
    day: 15,
    title: "Это мы",
    link: "https://open.spotify.com/track/6Z0b2L6rzp3FYyTRnUmCOk?si=AgdGyaI_RbSCiJOPRfQXTg",
    btnText: "Spotify",
  },
  {
    day: 16,
    title: "Уже сегодня Царица...",
    image: "gifts/zavtra.png",
    text: "Желаю удачи в крутках, я все нафармлю. Люблю тебя"
  },
  {
    day: 17,
    title: "Бжчдыджыщысь",
    text: "С меня желание я хламидиозик"
  },
  {
    day: 18,
    title: "б i n g o",
    image: "gifts/bin.png"
  },
  {
    day: 19,
    title: "Раз Два Три",
    text: "Ёлочка гори!(Проверь наш дом на пепееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееееее)"
  },
  {
    day: 20,
    title: "Любk.1!!!",
    text: "Ты самая лучшая"
  },
  {
    day: 21,
    title: "МРК",
    text: "СУНДУК ДЛВАОРВАОФЛДФВА КРОЛ ПЕРЕД ДВЕРЬЮ НАШЕЙ"
  },
  {
    day: 22,
    title: "ПРИЗЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕР",
    text: "ОБЯЗАТЕЛЬНО ПОСТУПЛЮ СОТКА ПО ПРОФМАТУ В КАРМАНЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕЕ!"
  },
  {
    day: 23,
    title: "Загляни в",
    text: " ОЗОН!!!!!!!!!!(Скину)"
  },
  {
    day: 24,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 25,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 26,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 27,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 28,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 29,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 30,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 31,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  }
];

const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const modalBox = modal.querySelector(".modal-box");
const modalClose = document.getElementById("modal-close");
const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const modalImage = document.getElementById("modal-image");
const modalGallery = document.getElementById("modal-gallery");
const modalBtn = document.getElementById("modal-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

modalImage.addEventListener("click", () => {
  if (modalImage.src) openLightbox(modalImage.src);
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

const now = new Date();
const currentDay = now.getDate();
const currentMonth = now.getMonth() + 1;

const openedDays = JSON.parse(localStorage.getItem("openedDays")) || [];

prizes.forEach((prize) => {
  const card = document.createElement("div");
  card.className = "card";

  const isUnlocked = (currentMonth === 12 && prize.day <= currentDay) || currentMonth === 1;
  const isOpened = openedDays.includes(prize.day);

  if (isOpened) {
    card.classList.add("opened");
  } else if (!isUnlocked) {
    card.classList.add("locked");
  }

  let hintText = "открыть";
  if (isOpened) {
    hintText = "открыто ✓";
  } else if (!isUnlocked) {
    hintText = `${prize.day} дек.`;
  }

  card.innerHTML = `
    <span class="day">${prize.day}</span>
    <span class="hint">${hintText}</span>
  `;

    card.addEventListener("click", () => {
    if (!isUnlocked) {
      modalBox.classList.remove("wide");
      modalDay.textContent = "Не открыто";
      modalTitle.textContent = "Время ещё не пришло!";
      modalText.textContent = `Жди ${prize.day} декабря, любовь`;
      modalImage.style.display = "none";
      modalGallery.style.display = "none";
      modalBtn.style.display = "none";
      modal.classList.add("open");
      return;
    }

    modalDay.textContent = `День ${prize.day}`;
    modalTitle.textContent = prize.title;
    modalText.textContent = prize.text || "";

    if (prize.image) {
      modalImage.src = prize.image;
      modalImage.style.display = "block";
    } else {
      modalImage.style.display = "none";
    }

    if (prize.images) {
      modalBox.classList.add("wide");
      modalGallery.innerHTML = "";
      prize.images.forEach((imgPath, index) => {
        const item = document.createElement("div");
        item.className = "gallery-item";

        const img = document.createElement("img");
        img.src = imgPath;
        img.alt = `Вариант ${index + 1}`;
        img.addEventListener("click", () => openLightbox(imgPath));

        const downloadBtn = document.createElement("a");
        downloadBtn.className = "gallery-download";
        downloadBtn.href = imgPath;
        downloadBtn.setAttribute("download", `avatar-${index + 1}.png`);
        if (window.location.protocol === "file:") {
          downloadBtn.setAttribute("target", "_blank");
        }
        downloadBtn.textContent = `Скачать #${index + 1}`;

        item.appendChild(img);
        item.appendChild(downloadBtn);
        modalGallery.appendChild(item);
      });
      modalGallery.style.display = "grid";
    } else {
      modalBox.classList.remove("wide");
      modalGallery.style.display = "none";
    }

    if (prize.link) {
      modalBtn.href = prize.link;
      modalBtn.textContent = prize.btnText || "Открыть подарок";
      modalBtn.style.display = "block";

        if (prize.download) {
            modalBtn.setAttribute("download", "");
            modalBtn.removeAttribute("target");
      } 
        else {
            modalBtn.removeAttribute("download");
            modalBtn.setAttribute("target", "_blank");
      }
    } else {
      modalBtn.style.display = "none";
    }

    modal.classList.add("open");

    if (!openedDays.includes(prize.day)) {
      openedDays.push(prize.day);
      localStorage.setItem("openedDays", JSON.stringify(openedDays));
      card.classList.add("opened");
      card.querySelector(".hint").textContent = "открыто ✓";
    }
  });

  calendar.appendChild(card);
});

modalClose.addEventListener("click", () => {
  modal.classList.remove("open");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("open");
  }
});
