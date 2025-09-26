const btn = document.querySelector("#btn");
const content = document.querySelector("#content");
const voice = document.querySelector("#voice");



const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = "hi-GB";
    window.speechSynthesis.speak(utterance);
};




function wishMe() 
{    
    let day = new Date()
     let hours = day.getHours()
     if(hours >= 0 && hours < 12) 
        {
             speak("Good Morning Roshaan")
            }
      else if(hours >= 12 && hours < 16)
         { 
            speak("Good Afternoon Hussnain")

          }  
      else {
         speak("Good Evening Daniyal")
        }
    }

window.addEventListener('load',()=>{ 
wishMe() 
})


const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.onresult = (event) => {
    const transcript = event.results[event.resultIndex][0].transcript.toLowerCase();
    content.innerText = transcript;
    takeCommand(transcript);
};




btn.addEventListener("click", () => {
    recognition.start();
    voice.style.display = "block";
    btn.style.display = "none";
});




const commands = {
    "hello": "hello sir, how can I help you?",
    "who are you": "I am rdh, your virtual assistant for your daily tasks , develop by team rdh",
    "who is famous leader in pakistan": "famous leader in pakistan is,imran khan & & pakistan army zindabaad",
    "open youtube": () => window.open("https://youtube.com/", "_blank"),
    "open google": () => window.open("https://google.com/", "_blank"),
    "open facebook": () => window.open("https://facebook.com/", "_blank"),
    "open instagram": () => window.open("https://instagram.com/", "_blank"),
    "open calculator": () => window.open("calculator://"),
    "open whatsapp": () => window.open("whatsapp://"),
    "time": () => speak(new Date().toLocaleTimeString()),
    "date": () => speak(new Date().toLocaleDateString()),
};



const takeCommand = (message) => {
    voice.style.display = "none";
    btn.style.display = "flex";
    
    for (const [key, value] of Object.entries(commands)) {
        if (message.includes(key)) {
            typeof value === 'function' ? value() : speak(value);
            return;
        }
    }
    


    const finalText = `This is what I found on the internet regarding ${message}`;
    speak(finalText);
    window.open(`https://www.google.com/search?q=${message}`, "_blank");


    
};







