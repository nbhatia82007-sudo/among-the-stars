/*=====================================
        AMONG THE STARS
======================================*/

const introScene = document.getElementById("introScene");
const rocketScene = document.getElementById("rocketScene");
const planet1 = document.getElementById("planet1");
const endingScene = document.getElementById("endingScene");

const beginBtn = document.getElementById("beginBtn");
const musicBtn = document.getElementById("musicBtn");

const bgMusic = document.getElementById("bgMusic");

const story1 = document.getElementById("story1");
const photo1 = document.getElementById("photo1");
const next1 = document.getElementById("next1");

let musicPlaying = false;
/*=====================================
      CREATE STARS
======================================*/

function createStars(){

    const sky = document.querySelector(".stars");

    for(let i=0;i<250;i++){

        const star=document.createElement("div");

        star.className="star";

        star.style.left=Math.random()*100+"%";

        star.style.top=Math.random()*100+"%";

        const size=Math.random()*3+1;

        star.style.width=size+"px";

        star.style.height=size+"px";

        star.style.animationDuration=(2+Math.random()*5)+"s";

        star.style.animationDelay=Math.random()*5+"s";

        sky.appendChild(star);

    }

}

createStars();
/*=====================================
        LOADER
======================================*/

window.onload=()=>{

    setTimeout(()=>{

        document.getElementById("loader").style.opacity="0";

        setTimeout(()=>{

            document.getElementById("loader").style.display="none";

        },1000);

    },1800);

};
/*=====================================
        MUSIC
======================================*/

musicBtn.onclick=()=>{

    if(!musicPlaying){

        bgMusic.play();

        musicBtn.innerHTML="Pause Music";

        musicPlaying=true;

    }

    else{

        bgMusic.pause();

        musicBtn.innerHTML="Play Music";

        musicPlaying=false;

    }

};
/*=====================================
        BEGIN JOURNEY
======================================*/

beginBtn.onclick = () => {

    // Automatically play music
    if (!musicPlaying) {

        bgMusic.play().catch((err) => {
            console.log("Music couldn't start:", err);
        });

        musicPlaying = true;

        musicBtn.innerHTML = "⏸ Pause Music";
    }

    introScene.classList.remove("active");

    rocketScene.classList.add("active");

    launchRocket();

};

/*=====================================
        ROCKET LAUNCH
======================================*/

function launchRocket(){

    const rocket=document.querySelector(".rocket");

    rocket.style.transition="3.5s ease-in-out";

    setTimeout(()=>{

        rocket.style.transform="translateY(-800px) scale(.5)";

    },700);

    setTimeout(()=>{

        rocketScene.classList.remove("active");

        showPlanet1();

    },4200);

}


/*=====================================
        PLANET 1
======================================*/

const alienLines=[

"A long time ago...",

"a girl named Tanisha looked up at the stars.",

"She often joked that she was an Alien. 👽",

"Maybe because she always saw the universe differently.",

"Quiet... curious... and beautifully unique.",

"And somehow, the stars always felt like home."

];

const readerLines = [

"She didn't just read stories...",

"she collected little pieces of every universe.",

"Every page she turned",

"made her heart a little kinder",

"and her imagination",

"shine a little brighter."

];

const artistLines=[

"Some people capture memories with cameras.",

"Tanisha captures them with a pencil.",

"A blank canvas never stays blank for long.",

"Every sketch carries a little piece of her imagination.",

"Her art doesn't just show the world...",

"It lets others see it through her eyes."

];

const stargazerLines=[

"When the world became a little too loud...",

"Tanisha looked up.",

"The moon became her quiet companion.",

"The stars whispered stories only dreamers could hear.",

"Every constellation felt like a friend.",

"And somewhere among them... she always found peace."

];

const friendshipLines=[

"Every beautiful story has a beginning...",

"Ours started in Class 11.",

"A month later, life took us to different schools.",

"But calls and messages kept the friendship alive.",

"After school, the distance mattered even less.",

];


function showPlanet1(){

    planet1.classList.add("active");

    story1.innerHTML="";

    photo1.style.display="none";

    next1.style.display="none";

    let line=0;

    typeNextLine();

    function typeNextLine(){

        if(line>=alienLines.length){

            revealPhoto();

            return;

        }

        const p=document.createElement("p");

        story1.appendChild(p);

        typeWriter(p,alienLines[line],0,()=>{

            line++;

            setTimeout(typeNextLine,700);

        });

    }

}


/*=====================================
        TYPEWRITER
======================================*/

function typeWriter(element,text,index,callback){

    if(index<text.length){

        element.innerHTML+=text.charAt(index);

        setTimeout(()=>{

            typeWriter(element,text,index+1,callback);

        },40);

    }

    else{

        if(callback) callback();

    }

}

const introText = document.getElementById("introText");
const introSubtitle = document.getElementById("introSubtitle");
const introMagic = document.getElementById("introMagic");

const introLines = [

"Among billions of stars,",

"there was one that always shined differently."

];

let introIndex = 0;

function typeIntro(){

    if(introIndex >= introLines.length){

        setTimeout(()=>{

            introSubtitle.innerHTML =
            "This is the story<br>of that star.";

        },600);

        setTimeout(()=>{

            introMagic.innerHTML =
            "✨ Begin the Journey ✨";

        },1600);

        return;

    }

    const p=document.createElement("p");

    introText.appendChild(p);

    typeWriter(p,introLines[introIndex],0,()=>{

        introIndex++;

        setTimeout(typeIntro,500);

    });

}

typeIntro();


/*=====================================
        PHOTO REVEAL
======================================*/

function revealPhoto(){

    photo1.style.display="block";

    photo1.style.opacity="0";

    photo1.style.transform="translateY(40px)";

    photo1.style.transition="1.5s";

    setTimeout(()=>{

        photo1.style.opacity="1";

        photo1.style.transform="translateY(0px)";

    },100);

    setTimeout(()=>{

        next1.style.display="inline-block";

    },1700);

}

next1.onclick=()=>{

    planet1.classList.remove("active");

    rocketScene.classList.add("active");

    const rocket=document.querySelector(".rocket");

    rocket.style.transform="translateY(0) scale(1)";

    setTimeout(()=>{

        rocket.style.transition="3s";

        rocket.style.transform="translateY(-800px) scale(.5)";

    },300);

    setTimeout(()=>{

        rocketScene.classList.remove("active");

        showPlanet2();

    },3400);

}
/*=====================================
        PLANET 2
======================================*/

function showPlanet2(){

    planet1.classList.remove("active");

    planet2.classList.add("active");

    const story2=document.getElementById("story2");

    const photo2=document.getElementById("photo2");

    const next2=document.getElementById("next2");

    story2.innerHTML="";

    photo2.style.display="none";

    next2.style.display="none";

    let line=0;

    typeNextLine();

    function typeNextLine(){

        if(line>=readerLines.length){

            photo2.style.display="block";

            photo2.style.opacity="0";

            photo2.style.transition="1.5s";

            setTimeout(()=>{

                photo2.style.opacity="1";

            },100);

            setTimeout(()=>{

                next2.style.display="inline-block";

            },1500);

            return;

        }

        const p=document.createElement("p");

        story2.appendChild(p);

        typeWriter(p,readerLines[line],0,()=>{

            line++;

            setTimeout(typeNextLine,650);

        });

    }

}

/*=====================================
        PLANET 3
======================================*/

function showPlanet3(){

    planet2.classList.remove("active");

    document.getElementById("planet3").classList.add("active");

    const story3=document.getElementById("story3");

    const photo3=document.getElementById("photo3");

    const next3=document.getElementById("next3");

    story3.innerHTML="";

    photo3.style.display="none";

    next3.style.display="none";

    let line=0;

    typeNextLine();

    function typeNextLine(){

        if(line>=artistLines.length){

            revealArtistPhoto();

            return;

        }

        const p=document.createElement("p");

        story3.appendChild(p);

        typeWriter(p,artistLines[line],0,()=>{

            line++;

            setTimeout(typeNextLine,650);

        });

    }

}
/*=====================================
        ARTIST PHOTO
======================================*/

function revealArtistPhoto(){

    const photo3=document.getElementById("photo3");

    const next3=document.getElementById("next3");

    photo3.style.display="block";

    photo3.style.opacity="0";

    photo3.style.transform="scale(.8) rotate(-5deg)";

    photo3.style.transition="1.5s";

    setTimeout(()=>{

        photo3.style.opacity="1";

        photo3.style.transform="scale(1) rotate(0deg)";

    },100);

    setTimeout(()=>{

        next3.style.display="inline-block";

    },1500);

}

/*=====================================
        NEXT BUTTON
======================================*/

document.getElementById("next2").onclick=()=>{

    document.getElementById("planet2").classList.remove("active");

    rocketScene.classList.add("active");

    const rocket=document.querySelector(".rocket");

    rocket.style.transform="translateY(0) scale(1)";

    setTimeout(()=>{

        rocket.style.transition="3s";

        rocket.style.transform="translateY(-800px) scale(.5)";

    },300);

    setTimeout(()=>{

        rocketScene.classList.remove("active");

        showPlanet3();

    },3400);

}
/*=====================================
        PLANET 4
======================================*/

function showPlanet4(){

    document.getElementById("planet3").classList.remove("active");

    document.getElementById("planet4").classList.add("active");

    const story4=document.getElementById("story4");

    const photo4=document.getElementById("photo4");

    const next4=document.getElementById("next4");

    story4.innerHTML="";

    photo4.style.display="none";

    next4.style.display="none";

    let line=0;

    typeNextLine();

    function typeNextLine(){

        if(line>=stargazerLines.length){

            revealStargazer();

            return;

        }

        const p=document.createElement("p");

        story4.appendChild(p);

        typeWriter(p,stargazerLines[line],0,()=>{

            line++;

            setTimeout(typeNextLine,650);

        });

    }

}

/*=====================================
        STARGAZER PHOTO
======================================*/

function revealStargazer(){

    const photo4=document.getElementById("photo4");

    const next4=document.getElementById("next4");

    photo4.style.display="block";

    photo4.style.opacity="0";

    photo4.style.transform="scale(.9)";

    photo4.style.transition="2s";

    setTimeout(()=>{

        photo4.style.opacity="1";

        photo4.style.transform="scale(1)";

    },100);

    setTimeout(()=>{

        next4.style.display="inline-block";

    },1700);

}
document.getElementById("next3").onclick=()=>{

    document.getElementById("planet3").classList.remove("active");

    rocketScene.classList.add("active");

    const rocket=document.querySelector(".rocket");

    rocket.style.transform="translateY(0) scale(1)";

    setTimeout(()=>{

        rocket.style.transition="3s";

        rocket.style.transform="translateY(-800px) scale(.5)";

    },300);

    setTimeout(()=>{

        rocketScene.classList.remove("active");

        showPlanet4();

    },3400);

}

/*=====================================
        PLANET 5
======================================*/

function showPlanet5(){

    document.getElementById("planet4").classList.remove("active");

    document.getElementById("planet5").classList.add("active");

    const story5=document.getElementById("story5");

    const photo5=document.getElementById("photo5");

    const next5=document.getElementById("next5");

    story5.innerHTML="";

    photo5.style.display="none";

    next5.style.display="none";

    let line=0;

    typeNextLine();

    function typeNextLine(){

        if(line>=friendshipLines.length){

            revealFriendship();

            return;

        }

        const p=document.createElement("p");

        story5.appendChild(p);

        typeWriter(p,friendshipLines[line],0,()=>{

            line++;

            setTimeout(typeNextLine,650);

        });

    }

}

/*=====================================
        FRIENDSHIP PHOTO
======================================*/

function revealFriendship(){

    const photo5=document.getElementById("photo5");

    const next5=document.getElementById("next5");

    photo5.style.display="block";

    photo5.style.opacity="0";

    photo5.style.transform="rotate(-8deg) scale(.85)";

    photo5.style.transition="1.5s";

    setTimeout(()=>{

        photo5.style.opacity="1";

        photo5.style.transform="rotate(0deg) scale(1)";

    },100);

    setTimeout(()=>{

        const quote=document.createElement("p");

        quote.className="friendshipQuote";

        quote.innerHTML="\"Some people enter our lives for a moment. The lucky ones stay for the story.\"";

        document.getElementById("story5").appendChild(quote);

    },1800);

    setTimeout(()=>{

        next5.style.display="inline-block";

    },3200);

}

document.getElementById("next4").onclick=()=>{

    document.getElementById("planet4").classList.remove("active");

    rocketScene.classList.add("active");

    const rocket=document.querySelector(".rocket");

    rocket.style.transform="translateY(0) scale(1)";

    setTimeout(()=>{

        rocket.style.transition="3s";

        rocket.style.transform="translateY(-800px) scale(.5)";

    },300);

    setTimeout(()=>{

        rocketScene.classList.remove("active");

        showPlanet5();

    },3400);

}

/*=====================================
        PLANET 6
======================================*/

function showPlanet6(){

    document.getElementById("planet5").classList.remove("active");

    document.getElementById("endingScene").classList.add("active");

    const ending=document.getElementById("endingText");

    ending.innerHTML="";

    let line=0;

    typeNextLine();

    function typeNextLine(){

        if(line>=dreamLines.length){

            showBirthdayMessage();

            return;

        }

        const p=document.createElement("p");

        ending.appendChild(p);

        typeWriter(p,dreamLines[line],0,()=>{

            line++;

            setTimeout(typeNextLine,650);

        });

    }

}

document.getElementById("next5").onclick=()=>{

    document.getElementById("planet5").classList.remove("active");

    rocketScene.classList.add("active");

    const rocket=document.querySelector(".rocket");

    rocket.style.transform="translateY(0) scale(1)";

    setTimeout(()=>{

        rocket.style.transition="3s";

        rocket.style.transform="translateY(-800px) scale(.5)";

    },300);

    setTimeout(()=>{

        rocketScene.classList.remove("active");

        showPlanet6();

    },3400);

}
/*=====================================
      FINAL MESSAGE
======================================*/

function showBirthdayMessage(){

    const ending=document.getElementById("endingText");

    const final=document.createElement("div");

    final.style.marginTop="45px";

    final.innerHTML=`

<h2 style="font-size:42px;color:#FFD76B;">
</h2>

<p style="font-size:24px;line-height:2;margin-top:20px;">

The universe is yours.

Thank you for being one of the few people who make the world feel a little calmer, kinder and brighter.

Never stop reading.

Never stop drawing.

Never stop looking at the stars.

Keep believing in your dreams, keep being proudly yourself, and one day I truly hope you'll stand beneath the cherry blossoms in Japan with a sketchbook in your hands and the same curiosity you've always carried.

Happy Birthday.

✨

</p>

`;

    ending.appendChild(final);

}

/*=====================================
            OPEN LETTER
======================================*/

const openLetter = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const replayBtn = document.getElementById("replayBtn");
const endingText = document.getElementById("endingText");

const letterMessage = `Dear Tanisha,

Happy Birthday. 🎂🌸❤️

From the day we met in Class 11,
I never imagined our friendship would come this far.

You once called yourself an alien. 👽

Maybe you really are.

Because people like you are rare—
the kind of people who make the world feel a little more magical.

Thank you for being exactly who you are. ✨

Never stop reading, 📚
because every book is another universe waiting for you.

Never stop drawing, 🎨
because your art lets others see the world through your eyes.

Never stop looking at the stars. 🌌✨
Because somewhere beneath the same night sky,
someone will always look at one particular star...
and think of you.

And never stop dreaming. 🌠

Anime has a beautiful way of reminding us
that every ordinary day can become the beginning
of an extraordinary adventure.

I hope your life becomes one of those stories—
filled with adventures,
wonderful people,
unexpected journeys,
and moments that make you smile years later.

Every heart quietly protects a dream. 💫

I hope you never let go of yours.

May you always walk beneath the cherry blossoms. 🌸

I hope you wander through the peaceful streets of Kyoto,
watch the lights of Tokyo sparkle after sunset,
visit the little bookstores and cozy cafés you've always dreamed about,
and discover the places that once existed
only in the worlds of your favorite anime. ✨

May every sketchbook become a travel diary,
filled with places you've explored,
memories you've collected,
and little pieces of your beautiful imagination.

And may every quiet dream you carry...
find its way to you. 🤍

May your next chapter be even more beautiful than the last. 🌸📖

Happy Birthday, Tanisha.
Keep shining✨

`;

openLetter.onclick = () => {

    // Hide the envelope
    envelope.style.display = "none";

    // Show the letter
    letter.style.display = "block";

    // Put the text inside the letter
    endingText.innerText = letterMessage;

    // Fade in
    setTimeout(() => {

        letter.style.opacity = "1";

    }, 100);

    // Show Replay button
    setTimeout(() => {

        replayBtn.style.display = "inline-block";

    }, 2000);

    // Show constellation
    setTimeout(() => {

        showConstellation();

    }, 3500);

    // Shooting star
    setTimeout(() => {

        shootingStar();

    }, 4700);

};

/*=====================================
            PLAY AGAIN
======================================*/

replayBtn.addEventListener("click", () => {

    location.reload();

});

/*====================================
        CHERRY BLOSSOMS
====================================*/

function createPetal(){

    const petals=document.getElementById("petals");

    const petal=document.createElement("div");

    petal.className="petal";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=
    (6+Math.random()*5)+"s";

    petal.style.opacity=
    .5+Math.random()*.5;

    petal.style.transform=
    `scale(${0.6+Math.random()})`;

    petals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },11000);

}
setInterval(createPetal,350);
/*=====================================
        CONSTELLATION
======================================*/

function showConstellation(){

const box=document.getElementById("constellation");

const name=document.getElementById("starName");

const birthday=document.getElementById("birthdayGlow");

const quote=document.getElementById("spaceQuote");

buildConstellation();

box.style.display="block";

setTimeout(()=>{

box.style.opacity="1";

},100);

setTimeout(()=>{

name.style.opacity="1";

},1800);

setTimeout(()=>{

birthday.style.opacity="1";

},3200);

setTimeout(()=>{

quote.style.opacity="1";

},4800);

}

/*=====================================
        SHOOTING STAR
======================================*/

function shootingStar(){

    const star=document.createElement("div");

    star.className="final-star";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2600);

}
/*====================================
        CONSTELLATION SKY
====================================*/

function buildConstellation(){

const field=document.getElementById("starField");

field.innerHTML="";

for(let i=0;i<60;i++){

const star=document.createElement("div");

star.className="const-star";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDelay=Math.random()*2+"s";

field.appendChild(star);

}

}