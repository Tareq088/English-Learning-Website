const loadCategory = async() =>{
    const response = await fetch("https://openapi.programming-hero.com/api/levels/all");
    const data = await response.json();
    // console.log(data.data);
    displayCategory(data.data)
}
// {id: 101, level_no: 1, lessonName: 'Basic Vocabulary'}
const displayCategory = (categories) =>{
    // console.log(lessions);
    categories.forEach( element => {
        // console.log(element)
        const lessionContainer = document.getElementById("lession-container");
        const div = document.createElement("div");
        // div.classList.add("")
        div.innerHTML =`
        <button onclick="loadLession('${element.level_no}')" class="btn btn-outline btn-primary"> <i class="fa-solid fa-book-open"></i>Lession- ${element.level_no}</button>
        `
        lessionContainer.appendChild(div)
    })
}

const loadLession = async(levelNo) =>{
    const response = await fetch(`https://openapi.programming-hero.com/api/level/${levelNo}`);
    const data = await response.json();
    // console.log(data.data);
    displayLession(data.data);
}
// {id: 5, level: 1, word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার'}
const displayLession = (lessions) =>{
    // console.log(lessions)
    const lessionDescription = document.getElementById("lession-description");
    
    lessions.forEach( lession =>{
        const div = document.createElement("div");
        div.innerHTML=`
        <div class="card card-border bg-base-100 p-10">
            <div class="card-actions ">
                <div class="mx-auto">            
                    <h2 class="border">${lession.word}</h2>
                    <p class="border">Meaning /Pronounciation</p>
                    <h2 class="">${lession.meaning} / ${lession.pronunciation}</h2>
                </div>
                <div class="card-body flex-row justify-between">
                    <div class="w-8 bg-blue-300" >
                        <img class="w-5" src="https://img.icons8.com/?size=100&id=59817&format=png&color=000000" alt="info button">
                    </div >
                    <div class="w-8 bg-blue-300">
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