const prizes = [
    {
    day: 3,
    title: "Скин специально для тебя!",
    text: "Я сделал (или подобрал) этот скин в Майнкрафт для тебя. Скорее примеряй!",
    image: "gifts/kessev-scr.png",
    link: "gifts/kessev.png",
    btnText: "Скачать скин (.png)",
    download: true
  },
  {
    day: 7,
    title: "Начало нашего адвента",
    text: "Сегодня первый день календаря! Загляни под подушку."
  },
  {
    day: 8,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 9,
    title: "Киновечер",
    text: "Вечером смотрим любой фильм, который выберешь ты."
  },
  {
    day: 10,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 11,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 12,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 13,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 14,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 15,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 16,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 17,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 18,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 19,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 20,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 21,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 22,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
  },
  {
    day: 23,
    title: "Любимый кофе",
    text: "Сегодня любой твой любимый напиток — с меня!"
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
const modalClose = document.getElementById("modal-close");
const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const modalImage = document.getElementById("modal-image");
const modalBtn = document.getElementById("modal-btn");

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
    hintText = `🔒 ${prize.day} дек.`;
  }

  card.innerHTML = `
    <span class="day">${prize.day}</span>
    <span class="hint">${hintText}</span>
  `;

    card.addEventListener("click", () => {
    // 1. Если день ещё закрыт — прячем картинку и кнопку от прошлых кликов!
    if (!isUnlocked) {
      modalDay.textContent = "🔒 Закрыто";
      modalTitle.textContent = "Рано подглядывать!";
      modalText.textContent = `Этот сюрприз откроется ${prize.day} декабря.`;
      modalImage.style.display = "none";
      modalBtn.style.display = "none";
      modal.classList.add("open");
      return;
    }

    // 2. Заполняем текст подарка
    modalDay.textContent = `День ${prize.day}`;
    modalTitle.textContent = prize.title;
    modalText.textContent = prize.text;

    // 3. Есть ли у этого дня картинка?
    if (prize.image) {
      modalImage.src = prize.image;
      modalImage.style.display = "block";
    } else {
      modalImage.style.display = "none";
    }

    // 4. Есть ли у этого дня файл или ссылка?
    if (prize.link) {
      modalBtn.href = prize.link;
      modalBtn.textContent = prize.btnText || "Открыть подарок";
      modalBtn.style.display = "block";

        if (prize.download) {
            modalBtn.setAttribute("download", "");
            modalBtn.removeAttribute("target"); // не открывать пустую вкладку при скачивании
      } 
        else {
            modalBtn.removeAttribute("download");
            modalBtn.setAttribute("target", "_blank"); // открывать обычные сайты в новой вкладке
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