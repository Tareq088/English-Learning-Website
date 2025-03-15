const removeActiveClass =() =>{
    const activeButtons = document.getElementsByClassName("active");
    console.log(activeButtons);
    for(let button of activeButtons){
        console.log(button);
        button.classList.remove("active");
    }
}

const loadCategory = async() =>{
    const response = await fetch("https://openapi.programming-hero.com/api/levels/all");
    const data = await response.json();
    // console.log(data.data);
    displayCategory(data.data)
}
// {id: 101, level_no: 1, lessonName: 'Basic Vocabulary'}
const displayCategory = (categories) =>{
    console.log(categories);
    categories.forEach( element => {
        // console.log(element)
        const lessionContainer = document.getElementById("lession-container");
        const div = document.createElement("div");
        // div.classList.add("")
        div.innerHTML =`
        <button id="btn-${element.level_no}" onclick="loadLession('${element.level_no}')" class="btn btn-outline btn-primary"> <i class="fa-solid fa-book-open"></i>Lession- ${element.level_no}</button>
        `
        lessionContainer.appendChild(div)
    })
}

const loadLession = async(levelNo) =>{
    const response = await fetch(`https://openapi.programming-hero.com/api/level/${levelNo}`);
    const data = await response.json();
    // console.log(data.data);
    removeActiveClass();
    displayLession(data.data);
    const clickedButton = document.getElementById(`btn-${levelNo}`);
    console.log(clickedButton);
    clickedButton.classList.add("active")
}
// {id: 5, level: 1, word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার'}
const displayLession = (lessions) =>{
    console.log(lessions);
    const lessionDescription = document.getElementById("lession-description");
    lessionDescription.innerHTML="";
    if(lessions.length == 0){
        lessionDescription.innerHTML = `
        <div class="flx flex-col col-span-3">
            <img class="block mx-auto" src="assets/alert-error.png" alt="">
            <p class="text-base font-semibold text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="text-3xl font-semibold text-[#292524]">নেক্সট Lesson এ যান</h2>
        </div> 
        `
    }  
    lessions.forEach( lession =>{
        const div = document.createElement("div");
        div.innerHTML=`
        <div class="card card-border bg-base-100 p-10">
            <div class="card-actions space-y-3">
                <div class="mx-auto space-y-2">            
                    <h2 class="text-2xl font-bold">${lession.word}</h2>
                    <p class="text-xl">Meaning /Pronounciation</p>
                    <h2 class="text-xl font-semibold">${lession.meaning} / ${lession.pronunciation}</h2>
                </div>
                <div class="card-body flex-row justify-between">
                    <div class="p-2 bg-blue-100 rounded-lg flex justify-center cursor-pointer" >
                        <img class="w-5" src="https://img.icons8.com/?size=100&id=59817&format=png&color=000000" alt="info button">
                    </div >
                    <div class="p-2 bg-blue-100 rounded-lg flex justify-center cursor-pointer">
                        <img class="w-5" src="https://img.icons8.com/?size=100&id=9983&format=png&color=000000" alt="info button">
                    </div> 
            </div>
            </div>
        </div>
    `
    lessionDescription.appendChild(div)
    })

}
// loadLession()
loadCategory();