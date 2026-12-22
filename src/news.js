var newsArray;

function updateNewsArray() {
  newsArray = [ // v1.2
    ["This news ticker was first created for 1.2 - it was stolen from randomtuba's Algebraic Progression, who in turn stole it from Antimatter Dimensions! lol","true","a1"],
    ["News is ticking...","true","a2"],
    ["My news ticker be fixed! Yippee","true","a3"],
    ["\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\ BACKSLASHES \\\\\\\\\\\\\\\\\\\\\\\\\\\\","true","a4"],
    ["Hello there!","true","a5"],
    ["Definitely didn't debug this with AI","true","a6"],
    ["[newsbait]","true","a7"],
    ["BREAKING NEWS: Jokes are to be cut by 50% - only 1 joke/page will be instated soon...","true","a8"],
    ["I wonder how many 1's I can type here: 11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111","true","a9"],
    ["You will never understand the inner workings of the human mind. Especially not mine.","true","a10"],
    ["Go Outside","true","a11"],
    ["-Never mind.","true","a12"],
    ["You have 10^^^eee1190 new notifications.","true","a13"],
    ["This news ticker was born on Thursday, 10th December, 2026.","true","a14"],
    ["The answer is 6122118","true","a15"],
    [`(ﾉ˵•̀ ᴗ -˵)ﾉ*:・ﾟ✧`,"true","a16"],
    [`This message had a 1/${35 * 10} chance of appearing!`, (Math.random > 0.9) ,"a17"],
    ["In my opinion there are too many bushes and not enough shrubs","true","a18"],
    ["Randomosity!! It's good for you AND it annoys other people!","true","a19"],
    ["while (true) {alert(`AAAAAAA!!!`)};","true","a20"],
    ["Support bitshrub0","true","a21"],
    ["Onions...","true","a22"],
    ["Friendship (with beaver)","true","a23"],
    ["If you have any complaints please chuck them in the suggestion box, I will read them there","true","a24"],
    ["If the AI has actually proved the Riemann Hypothesis I'm going to throw a fit","true","a25"],
    ["a26","true","a26"],
    ["#freefrench","true","a27"],
    ["I need to know the answers!","true","a28"],
    ["STOP ITTTTT","true","a29"],
    ["I am Plotting... Ehehehehehehehehehehehe...","true","a30"],
    ["Mmmm, purples","true","a31"],
    ["\"Number\" - FlamemasterNXF","true","a32"],
    ["*manipulates timeline* This news ticker was born on Saturday 24th April, 2007.","true","a33"],
    ["Shopping list: 1. Kelp 2. America 3. Hang tree 4. Desperation 5. Air 6. The Second Gate 7. The shopping list","true","a34"],
    ["How dare you look into my code! Have at thee!","false","a35"],
    [`${Math.random().toFixed(5)}`,"true","a36"],
    [`Semicolons;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;`,"true","a37"],
    [`${Math.floor(Math.random() * 2147483648)} breaks the game`,"true","a38"],
    [`Me when I type in 2147483648-`,"true","a39"],
    [`頑張って！！`,"true","a40"],
    [`You have activated enough PhysONGs to create an unlimited multiplicity of universes replicating through hyperinflation at a rate that accelerates itself, with each universe I WAS JOKING.`,"true","a41"],
    [`*** Slaying idly ***`,"true","a42"],
    [`Did you konw taht eevn if all lretets expect the frist and lsat are jbleumd, it's uuslaly slitl rlbadeae?`,"true","a43"],
    [`If I was transmitting silly words down the radio to interrupt news bulletins I would be happy`,"true","a44"],
    [`9+3i+7j+4k = Big`,"true","a45"],
    [`stupid rotated frigging squares`,"true","a46"],
    [`sdrawkcab stiucsib stae`,"true","a47"],
    [`eats biscuits backwards backwards`,"true","a48"],
    [`eats biscuits forwards`,"true","a49"],
    [`This was made 76.3% in JS, 14.7% in HTML, and 9% in CSS, as of v1.4.`,"true","a50"],
    ["CSS being weird and funky","true","a51"],
    ["So this is war...","true","a52"],
    ["Be sure to suggest ideas in the Suggestion Box!","true","a53"],
    ["Bujwuffle","true","a54"],
    ["Why is this so complicated?!","true","a55"],
  ]
}

var s;
var scrollTimeouts = [];
var nextMsgIndex;
function goNews() {
  s = document.getElementById("news");
  scrollNextMessage();
}
function scrollNextMessage() {
  
  updateNewsArray();
  //select a message at random
if(!s)return
  try {
    do {
      nextMsgIndex = Math.floor(newsSelection());
    } while (!eval(newsArray[nextMsgIndex][1]));
  } catch (e) {
    console.error("Newsarray doesn't work at idx " + nextMsgIndex);
  }

  scrollTimeouts.forEach(function (v) {
    clearTimeout(v);
  });
  scrollTimeouts = [];

  //set the text
  s.innerHTML = newsArray[nextMsgIndex][0];
  //get the parent width so we can start the message beyond it
  let parentWidth = s.parentElement.clientWidth;

  //set the transition to blank so the move happens immediately
  s.style.transition = "";
  //move div_text to the right, beyond the edge of the div_container
  s.style.transform = "translateX(" + parentWidth + "px)";
  //we need to use a setTimeout here to allow the browser time to move the div_text before we start the scrolling
  scrollTimeouts.push(
    setTimeout(function () {
      //distance to travel is s.parentElement.clientWidth + s.clientWidth + parent padding
      //we want to travel at rate pixels per second so we need to travel for (distance / rate) seconds
      let dist = s.parentElement.clientWidth + s.clientWidth + 20; //20 is div_container padding
      let rate = 150; //change this value to change the scroll speed
      let transformDuration = Math.max(dist / rate, 2);

      //set the transition duration
      s.style.transition = "transform " + transformDuration + "s linear";
      let textWidth = s.clientWidth;
      //we need to move it to -(width+parent padding) before it won't be visible
      s.style.transform = "translateX(-" + (textWidth + 5) + "px)";
      //automatically start the next message scrolling after this one finishes
      //you could add more time to this timeout if you wanted to have some time between messages
      scrollTimeouts.push(
        // setTimeout(scrollNextMessage, Math.ceil(transformDuration * 1000-10000+s.textContent.length*90))
        setTimeout(scrollNextMessage, Math.ceil(transformDuration * 900))
      );
    }, 100)
  );
}

function newsSelection() {
  if(true) {
    let x = Math.random() * newsArray.length;
    return x
  }
}
