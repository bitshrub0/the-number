function updateText() {
    document.getElementById("number").innerText = `${format(data.number, data.precision)}`
    document.getElementById("timeWasted").innerText = `${formatTime(data.number, 2)}`
    if (data.number > 30) document.getElementById("comment1").innerText = `That's not very long... keep waiting.`
    if (data.number > 60) document.getElementById("comment1").innerText = `Wow, another format!!!! :O`
    if (data.number > 120) document.getElementById("comment1").innerText = `If you're bored, NOT MY PROBLEM. Check out the jokes, there's quite a few.`
    if (data.number > 300) document.getElementById("comment1").innerText = `So uh... nice weather, isn't it?`
    if (data.number > 480) document.getElementById("comment1").innerText = `The Number likes to be Numbering, it pleases Him`
    if (data.number > 600) document.getElementById("comment1").innerText = `Do be do be doo...`
    if (data.number > 900) document.getElementById("comment1").innerText = `I love putting in these meta-comments, they're super fun`
    if (data.number > 1200) document.getElementById("comment1").innerText = `Nice commitment, you are doing well`
    if (data.number > 1440) document.getElementById("comment1").innerText = `I bet you're thinking when these comments actually end, so to speak.`
    if (data.number > 1480) document.getElementById("comment1").innerText = `This keeps going for a long time lol`
    if (data.number > 1500) document.getElementById("comment1").innerText = `You're just going to KEEP WAITING, aren't you? Fine.`
    if (data.number > 1800) document.getElementById("comment1").innerText = `You haven't waited long enough`
    if (data.number > 2200) document.getElementById("comment1").innerText = `You still haven't waited long enough`
    if (data.number > 2700) document.getElementById("comment1").innerText = `You STILL haven't waited long enough`
    if (data.number > 3150) document.getElementById("comment1").innerText = `Guess what? You still haven't waited long enough`
    if (data.number > 3300) document.getElementById("comment1").innerText = `Be back in a second.`
    if (data.number > 3600) document.getElementById("comment1").innerText = `An hour... you have passed the first test. And yes, there are more levels of patience to overcome. Keep waiting!!`
    if (data.number > 4500) document.getElementById("comment1").innerText = `It makes it more interesting if you listen to epic anime music while waiting`
    if (data.number > 5400) document.getElementById("comment1").innerText = `wheeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee`
    if (data.number > 6300) document.getElementById("comment1").innerText = `Fun times, this.`
    if (data.number > 7200) document.getElementById("comment1").innerText = `Two hours is nice, but the end (if there is one) is a long way off...`
    if (data.number > 9000) document.getElementById("comment1").innerText = `It actually takes quite a while to code all of this stuff, so thanks for waiting this long. I really appreciate it.`
    if (data.number > 10770) document.getElementById("comment1").innerText = `Oh, and by the way, if you cheated, then I know where you live`
    if (data.number > 10800) document.getElementById("comment1").innerText = `The waiting...`
    if (data.number > 14400) document.getElementById("comment1").innerText = `Why are you still here??`
    if (data.number > 15687) document.getElementById("comment1").innerText = `QUICK https://sites.google.com/view/6300402/home`
    if (data.number > 15688) document.getElementById("comment1").innerText = `You missed the secret!`
    if (data.number > 18000) document.getElementById("comment1").innerText = `Five hours... dedication.`
    if (data.number > 25200) document.getElementById("comment1").innerText = `This is insanity.`
    if (data.number > 28800) document.getElementById("comment1").innerText = `GO OUTSIDE! TOUCH SOME GRASS!!`
    if (data.number > 36000) document.getElementById("comment1").innerText = `Did you? I hope you did, because here begins the torment of TIME!!`
    if (data.number > 45000) document.getElementById("comment1").innerText = `I hope you didn't do this in one go. You must be suffering.`
    if (data.number > 54000) document.getElementById("comment1").innerText = `Please go to sleep`
    if (data.number > 72000) document.getElementById("comment1").innerText = `Mad. Absolutely mad, I tell you.`
    if (data.number > 86400) document.getElementById("comment1").innerText = `A day? A WHOLE DAY? Impressive. You've reached Tertiary Timewall. I applaud you. That's all I have for now, but come back soon.`
    if (data.numMod < 0.25) {
        let jokeVal = jokes[ranInt(jokes.length)] // jokes!
        let jokeVal2 = jokes[ranInt2(jokes.length)] // more jokes!
        document.getElementById("joke1").innerText = `The Number: ${jokeVal}`
        document.getElementById("joke2").innerText = `${jokeVal2}`
    }
}
