let allRecipes = []
let httpReq = new XMLHttpRequest()
httpReq.open("GET" , "https://forkify-api.herokuapp.com/api/search?q=pizza")
httpReq.send()
httpReq.addEventListener("readystatechange" , function(){
    if( httpReq.readyState == 4 && httpReq.status == 200){
        allRecipes = JSON.parse(httpReq.response).recipes
        displayAllRecipes() 
    }
})
// fetch("https://forkify-api.herokuapp.com/api/search?q=pizza").then((result) => {
//   let allRecipes = result.json()
//   console.log(allRecipes)
//   return allRecipes;
// })
// .then((allRecipes)=> {
//   return allRecipes
// })
// .then((allRecipes) => {
//   displayAllRecipes()
// })
function displayAllRecipes(){
    let allRecipesBox= ""
    for(let i =0 ; i < allRecipes.length ; i++){
        allRecipesBox+=`
        <div class="col-lg-4">
        <div class="card text-center">
          <img src="${allRecipes[i].image_url}" class="card-img-top " alt="">
          <div class="card-body">
            <h5 class="card-title"> ${allRecipes[i].title}</h5>
            <p class="card-text">${allRecipes[i].publisher} </p>
            <a href="${allRecipes[i].publisher_url}" class="btn btn-primary" target="_blank">Show Recipe</a>
          </div>
        </div>
      </div>
      `
    }
  document.getElementById("row_pizza") .innerHTML = allRecipesBox
}
//search 
function search(term){
  let allRecipesBoxs = ""
   for(let i = 0 ; i < allRecipes.length ; i++){
      if( allRecipes[i].title.toLowerCase().includes(term.toLowerCase().trim())){
        allRecipesBoxs +=`
        <div class="col-lg-4">
        <div class="card text-center">
          <img src="${allRecipes[i].image_url}" class="card-img-top " alt="">
          <div class="card-body">
            <h5 class="card-title"> ${allRecipes[i].title}</h5>
            <p class="card-text">${allRecipes[i].publisher} </p>
            <a href="${allRecipes[i].publisher_url}" class="btn btn-primary">Show Recipe</a>
          </div>
        </div>
      </div>
      `
      }   
   }
   
   document.getElementById("row_pizza") .innerHTML = allRecipesBoxs
}