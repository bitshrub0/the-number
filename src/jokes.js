const jokes = ["[Copyright law prevents me from saying this.]", "Might be contaminated", "Hi Flame", "NOTE: Put joke here", "I like this game", "Support Lizard Panini", "Join the Gwa", // 7
               "EEEEEEEEEEEEEEEEEEEEEEEE", "quack", "360 258 272", "いいですね。", "Sponsored by KIRIN Milk Tea", "Now with more jokes!", "Noooooooooooo", // 14
               "https://xkcd.com/505/", "*CRASH*", "Damnation", "Why????", "Back in my day pigeons wore TOP HATS and WAISTCOATS", "Watch this space", "Don't do it!", // 21
               "Mmmmm, delicious", "GO OUTSIDE RIGHT NOW AND TOUCH SOME GRASS", "26925134898", "Press Ctrl+Alt+F4 for free NaN", "#freefrench", "~~~Hover~~~", // 27
               "What time is it? I don't know.", "My sandwich!", "Rubik's Cube 17.543", "Sponsored by Integer-Bit Syndrome", "Time signature 5/4", "cheese", "Ahahahahahaha...", "Whooppee!!", // 35
               "Please take one minute of silence for those who have fallen: thedarklord2317_01247", "The wavefunction will/won't collapse at the third qupip", // 37
               "Pallid, I combust anguish to invalidate Vietnamese passport control!!", "qwertyuiopasdfghjklzxcvbnm`1234567890-=[];'#\,./¬!£$%^&*()_+{}:@~|<>?", "How dare you!!", // 40
               "Bee", "Hover for more info", "N+7", "Now with 100% more colour", "HONK", "No Yes Yes No Yes Yes No No Yes What?", "My brain grows weary of these jokes", // 47
               "Belated and Dated, Better Off Buried", "Numbers!", "Whimsy!", "3<5", "let numbers = 906,150,257", "This was made 84.1% in JS, 12.7% in HTML, and 3.2% in CSS as of v1.23", // 53
               "\"Number\" - FlamemasterNXF", "I forgot", "This is too many jokes...", "There can never be too many jokes!", "BREAKING NEWS: I dropped my iPhone off a cliff and now it's broken", // 58
               "You can do custom-text links in Discord like this: [text](link)", "Self referencing https://bitshrub0.github.io/the-number/", "Nope", "Wombaticus Platypus", //
               "\"Absolutely riveting\" - waffelz7828", "I get bored... jokes are hard to come up with", "This is a metajoke, it is the 61st joke and a metametajoke about a metajoke about being meta.",
               "What has 99 keys but cannot open a single door?", "Did you know 'sned' means to cut or trim?", "Lambda calculus my beloved", `${data.random}`, `Unix time ${data.time}`, "No."] // it's joke time people - 67 jokes so far
//get random integer
function ranInt(max) {
  return Math.floor(Math.random() * max);
}
function ranInt2(max2) {
  return Math.floor(Math.random() * max2);
}
let jokeVal = jokes[ranInt(jokes.length)] // jokes!
let jokeVal2 = jokes[ranInt2(jokes.length)] // more jokes!
