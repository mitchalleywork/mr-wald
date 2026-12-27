const fortunes = [
  "Peyton, you’ll nail a black diamond. I’ll need help getting off the couch.",
  "Ally will say “one more run.” Pack a sandwich. She means six.",
  "Your mom will call it an easy blue. The mountain will respectfully disagree.",
  "You’ll get eight inches of powder. Peyton, that’s up to my eyebrows.",
  "Someone in Park City will drop a fry. I’ll feel it from here.",
  "A ski instructor will yell “pizza!” I’m afraid I have some bad news about the pizza.",
  "You’ll have a spectacular view from the top. From down here it’s mostly shins.",
  "The next lift you take will be me. Two hands, please. Support the middle.",
  "Ski patrol will find me in the lodge, patrolling a grilled cheese.",
  "You’ll catch some air. I’ll catch whatever falls out of your jacket.",
  "A cold front is coming. I’ve made arrangements to live inside your hoodie.",
  "You’ll hear a tiny avalanche. That’s just me shaking off one snowflake.",
  "Ally will suggest a double black. I’ll counter with a double cheeseburger.",
  "You’ll find a little black hair on your ski jacket. See? I made the trip.",
  "Peyton, you’ll set a speed record. I’ll beat it when you open the fridge.",
  "Your toes will be cold tonight. I can do both feet at once if I lie sideways.",
  "There’s a hot dog in your future. I’ve located a heating vent.",
  "You’ll make fresh tracks. I’ll make two little rows with a belly stripe in the middle.",
  "The three of you will ski from open to close. I’ll nap in solidarity.",
  "Your next chairlift ride will last seven minutes. That’s 49 dog minutes apart.",
  "A stranger will ask how long I’ve been skiing. About two feet. Nose to tail.",
  "At midnight, you’ll get a New Year’s kiss. Mine’s coming by express lick.",
  "My New Year’s resolution will last until the first person says “cheese.”",
  "You’ll try to leave the room. Interesting. Where are we going?",
  "There’s a dramatic rescue in your future. My ball’s under the couch again.",
  "You’ll save me a tiny bite. My lawyer says “tiny” is open to interpretation.",
  "A small puddle will appear indoors. Early reports suggest a plumbing issue.",
  "You’ll ask who’s a good boy. The polls close at five. I like my chances.",
  "You’ll find a warm seat by the fire. I’m in it. We can make this work.",
  "Peyton, you’ll want five minutes to yourself. I’ll come with you.",
  "The vet will ask who gave me people food. I’ll forget how to speak.",
  "One of my Christmas presents will still squeak by New Year’s. I’m working on it.",
  "Ibby will knock something off the counter. I’ll be directly below. Teamwork.",
  "Oakley will teach me patience. We’re starting right after snacks. Is it time yet?",
  "Chanel, Mo Mo and Ginny will need a fourth horse. I’ve got the length.",
  "There’ll be writing in the snow. I’ve been practicing my cursive.",
];

const nicknames = ["Waldo", "Mr. Wald", "Wa Wa", "Odd-wald"];
const postcard = document.querySelector(".postcard");
const oswald = document.querySelector("#oswald");
const special = document.querySelector("#special");
const speaker = document.querySelector("#speaker");
const fortune = document.querySelector("#fortune");

let deck = [];
let previous;
let draws = 0;

function drawFortune() {
  if (!deck.length) {
    deck = [...fortunes];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    // The last card in the array is the first one dealt.
    const first = deck.length - 1;
    if (deck[first] === previous) {
      [deck[first], deck[0]] = [deck[0], deck[first]];
    }
  }
  previous = deck.pop();
  return previous;
}

oswald.addEventListener("click", () => {
  const { state } = postcard.dataset;
  if (state === "burrowing") return;

  // Restart the ears and wiggle even if the previous tap is still animating.
  oswald.classList.remove("wiggle");
  void oswald.offsetWidth;
  oswald.classList.add("wiggle");
  if (state === "ready") return;

  speaker.textContent = `${nicknames[draws % nicknames.length]} predicts`;
  fortune.textContent = drawFortune();
  draws++;

  const ready = draws === 3;
  postcard.dataset.state = ready ? "ready" : "playing";
  special.hidden = !ready;
  oswald.setAttribute("aria-label", ready ? "Make Mr. Wald wiggle" : "Tap for another fortune");
});

special.addEventListener("click", async () => {
  if (postcard.dataset.state !== "ready") return;

  postcard.dataset.state = "burrowing";
  oswald.classList.remove("wiggle");
  oswald.setAttribute("aria-label", "Mr. Wald is getting cozy");
  oswald.setAttribute("aria-disabled", "true");
  oswald.focus({ preventScroll: true });
  special.hidden = true;

  // No wait with reduced motion; changing that preference mid-dive cancels the animation.
  const peek = oswald.querySelector(".peek");
  await Promise.allSettled(peek.getAnimations().map(animation => animation.finished));

  speaker.textContent = "Special fortune";
  fortune.textContent = "A tall beginner skier will arrive Tuesday. He will be slow. Be nice. He’s really excited to see you.";
  postcard.dataset.state = "special";
  oswald.removeAttribute("aria-disabled");
  oswald.setAttribute("aria-label", "Tap for another fortune");
});
