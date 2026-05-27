// Countdown Timer
const eventDate = new Date("May 30, 2026 14:00:00").getTime();

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const partyMessage = document.getElementById("party-message");

const countdown = setInterval(() => {

  const currentTime = new Date().getTime();

  const difference = eventDate - currentTime;

  if (difference <= 0) {
    clearInterval(countdown);

    partyMessage.textContent = "The party is happening now! 🎉";

    daysElement.textContent = 0;
    hoursElement.textContent = 0;
    minutesElement.textContent = 0;
    secondsElement.textContent = 0;

    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (difference % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (difference % (1000 * 60)) /
    1000
  );

  daysElement.textContent = days;
  hoursElement.textContent = hours;
  minutesElement.textContent = minutes;
  secondsElement.textContent = seconds;

}, 1000);


// Party Schedule
const schedule = [
  {
    time: "2:00 PM",
    activity: "Guest Arrival"
  },

  {
    time: "2:30 PM",
    activity: "Games and Dancing"
  },

  {
    time: "3:30 PM",
    activity: "Food and Drinks"
  },

  {
    time: "4:00 PM",
    activity: "Cake Cutting"
  },

  {
    time: "5:00 PM",
    activity: "Photo Session"
  }
];

const scheduleList = document.getElementById("schedule-list");

schedule.forEach((item) => {

  const scheduleItem = document.createElement("div");

  scheduleItem.classList.add("schedule-item");

  scheduleItem.innerHTML = `
    <h3>${item.time}</h3>
    <p>${item.activity}</p>
  `;

  scheduleList.appendChild(scheduleItem);
});


// Guest List
const guests = [
  "Chinedu",
  "Amara",
  "David",
  "Sandra",
  "Tobi"
];

const guestList = document.getElementById("guest-list");

function displayGuests() {

  guestList.innerHTML = "";

  guests.forEach((guest, index) => {

    const guestItem = document.createElement("li");

    guestItem.classList.add("guest-item");

    guestItem.innerHTML = `
      <span>${guest}</span>
      <button class="remove-btn" onclick="removeGuest(${index})">
        Remove
      </button>
    `;

    guestList.appendChild(guestItem);
  });
}

function removeGuest(index) {

  guests.splice(index, 1);

  displayGuests();
}

displayGuests();


// RSVP Form
const rsvpForm = document.getElementById("rsvpForm");
const successMessage = document.getElementById("success-message");

let comingCount = 0;
let maybeCount = 0;
let notComingCount = 0;

const comingElement = document.getElementById("coming-count");
const maybeElement = document.getElementById("maybe-count");
const notComingElement = document.getElementById("not-coming-count");

rsvpForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const guestNumber = document.getElementById("guestNumber").value;
  const attendance = document.getElementById("attendance").value;

  if (
    fullName === "" ||
    email === "" ||
    guestNumber === "" ||
    attendance === ""
  ) {
    alert("Please fill in all required fields.");
    return;
  }

  if (attendance === "coming") {
    comingCount++;
  }

  else if (attendance === "maybe") {
    maybeCount++;
  }

  else {
    notComingCount++;
  }

  comingElement.textContent = comingCount;
  maybeElement.textContent = maybeCount;
  notComingElement.textContent = notComingCount;

  successMessage.textContent = "RSVP submitted successfully!";

  rsvpForm.reset();
});
