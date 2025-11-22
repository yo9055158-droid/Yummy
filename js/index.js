let openNavBtn = document.querySelector("#openNavBtn");
let closeNavBtn = document.querySelector("#closeNavBtn");
let sideNav = document.querySelector("#sideNav");
let startNav = document.querySelector("#startNav");
let Search = document.querySelector("#Search");
let meals = document.querySelector("#meals");
let searchInputs = document.querySelector(".searchInputs");
let search_by_name = document.querySelector("#search_by_name");
let search_by_letter = document.querySelector("#search_by_letter");
let links = document.querySelectorAll(".links li");
let Categories = document.querySelector("#Categories");
let Areas = document.querySelector("#Areas");
let Ingredients = document.querySelector("#Ingredients");
let Contact = document.querySelector("#Contact");
let ContactForm = document.querySelector("#ContactForm");



//     open NavBar
function openNav() {
    sideNav.classList.add("open");
    startNav.classList.add("open");
    openNavBtn.classList.add("d-none")
    closeNavBtn.classList.remove("d-none")

    links.forEach((li, index) => {
        setTimeout(() => {
            li.classList.add("show");
        }, index * 120);
    });
}
openNavBtn.addEventListener("click", openNav);

//       close NavBar
function closeNav() {
    sideNav.classList.remove("open");
    startNav.classList.remove("open");
    openNavBtn.classList.remove("d-none")
    closeNavBtn.classList.add("d-none")

    links.forEach(li => li.classList.remove("show"));
}
closeNavBtn.addEventListener("click", closeNav);


// open Search form
Search.addEventListener("click", function (e) {
    meals.classList.add("d-none")
    searchInputs.classList.remove("d-none")
    ContactForm.classList.add("d-none")
    closeNav()
})

// search by name
search_by_name.addEventListener("input", function (e) {
    getmeals_ByName(e.target.value)
})
// search by letter
search_by_letter.addEventListener("input", function (e) {
    getmeals_ByLetter(e.target.value)
})

//     open list of Categories
Categories.addEventListener("click", function (e) {
    meals.classList.remove("d-none")
    searchInputs.classList.add("d-none")
    ContactForm.classList.add("d-none")
    getCategories()

    closeNav()

})

//     open list of Areas
Areas.addEventListener("click", function (e) {
    meals.classList.remove("d-none")
    searchInputs.classList.add("d-none")
    ContactForm.classList.add("d-none")
    getAreas()
    closeNav()
})

//     open list of Ingredients
Ingredients.addEventListener("click", function (e) {
    meals.classList.remove("d-none")
    searchInputs.classList.add("d-none")
    ContactForm.classList.add("d-none")
    getIngredients()
    closeNav()
})

//     open Contact form
Contact.addEventListener("click", function (e) {
    meals.classList.add("d-none")
    searchInputs.classList.add("d-none")
    ContactForm.classList.remove("d-none")
    closeNav()
})


//   get all Meals
async function getmeals() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    let data = await res.json();

    displayMeals(data.meals);
}
getmeals();


//    Display Meals
function displayMeals(list) {
    let cartona = "";

    for (let i = 0; i < list.length; i++) {
        cartona += `
        <div class="col-md-3">
            <div  onclick="getMealDetails('${list[i].idMeal}')" class="img_holder w-100 position-relative d-block overflow-hidden">
                <img src="${list[i].strMealThumb}" class="img-fluid w-100 rounded-2" />
                <div class="content position-absolute"><h2>${list[i].strMeal}</h2></div>
            </div>
        </div>
        `;
    }

    document.querySelector(".myBody").innerHTML = cartona;
}

//     Get meals by name
async function getmeals_ByName(term) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`);
    let meal = await res.json();

    displayMeals(meal.meals)
    meals.classList.remove("d-none")
}

// Get meals by letter
async function getmeals_ByLetter(term) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${term}`);
    let meal = await res.json();

    displayMeals(meal.meals)
    meals.classList.remove("d-none")
}

//       get all Categories
async function getCategories() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    let Category = await res.json();

    displayCategories(Category.categories);
}

//       Display all Categories
function displayCategories(list) {
    let cartona = "";

    for (let i = 0; i < list.length; i++) {
        cartona += `
        <div class="col-md-3">
            <div onclick="getCategoryMeals('${list[i].strCategory}')" class="img_holder w-100 position-relative d-block overflow-hidden category-img">
                <img src="${list[i].strCategoryThumb}" class="img-fluid rounded-2 " />
                <div class="content position-absolute d-flex flex-column text-center">
                <h2>${list[i].strCategory}</h2>
                <p>${list[i].strCategoryDescription.split(" ").slice(0, 20).join(" ")}</p>
                </div>
            </div>
        </div>
        `;
    }

    document.querySelector(".myBody").innerHTML = cartona;

}

//       Display all Categories meals
async function getCategoryMeals(name) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`);
    let x = await res.json();
    displayMeals(x.meals)
}


//        Get all Areas
async function getAreas() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    let Area = await res.json();

    displayAreas(Area.meals);
}

//        Display all Areas
function displayAreas(list) {
    let cartona = "";

    for (let i = 0; i < list.length; i++) {
        cartona += `
        <div class="col-md-3">
            <div onclick="getAreasMeals('${list[i].strArea}')" class="img_holder w-100 position-relative d-block overflow-hidden category-img">
                <img  src="./images/Area.png" alt="area_img" class="img-fluid rounded-2 " />
                <h2 class="text-white">${list[i].strArea}</h2>
            </div>
        </div>
        `;
    }

    document.querySelector(".myBody").innerHTML = cartona;

}
//           Display all Areas meals
async function getAreasMeals(name) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${name}`);
    let x = await res.json();
    displayMeals(x.meals)
}



//    Get all Ingredients
async function getIngredients() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
    let Ingredient = await res.json();

    displayIngredients(Ingredient.meals);
}

//         Display all Ingredients
function displayIngredients(list) {
    let cartona = "";

    for (let i = 0; i < list.length; i++) {
        cartona += `
        <div class="col-md-3">
            <div onclick="getIngredientsMeals('${list[i].strIngredient}')" class="img_holder w-100 position-relative d-block overflow-hidden category-img text-center">
                <img  src="./images/Ingredients.png" alt="area_img" class="img-fluid rounded-2 " />
                <h2 class="text-white">${list[i].strIngredient}</h2>
                 <p class="text-white">${(list[i].strDescription || "").split(" ").slice(0, 20).join(" ")}</p>
            </div>
        </div>
        `;
    }

    document.querySelector(".myBody").innerHTML = cartona;

}
//      Display all Ingredients meals
async function getIngredientsMeals(name) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${name}`);
    let x = await res.json();
    displayMeals(x.meals)
}



//       get meal details
async function getMealDetails(id) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let meal = await res.json();

    displayMealDetails(meal.meals[0]);
}

//     display meal details
function displayMealDetails(meal) {

    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim() !== "") {
            ingredients += `
                <span class="badge bg-info text-dark m-1 p-2">
                    ${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}
                </span>
            `;
        }
    }

    let tags = "";
    if (meal.strTags) {
        meal.strTags.split(",").forEach(tag => {
            tags += `<span class="badge bg-warning text-dark m-1 p-2">${tag}</span>`;
        });
    }

    let cartona = `
        <div class="row mt-3">
            <div class="col-md-4">
                <img src="${meal.strMealThumb}" class="img-fluid rounded-3 mb-3" />
                <h2 class="text-white">${meal.strMeal}</h2>
            </div>

            <div class="col-md-8 text-white">
                <h2>Instructions</h2>
                <p>${meal.strInstructions}</p>

                <h3 class="mt-4">Area : <span class="fw-bold">${meal.strArea}</span></h3>
                <h3 class="mt-2">Category : <span class="fw-bold">${meal.strCategory}</span></h3>

                <h3 class="mt-4">Recipes :</h3>
                <div class="mb-3 d-flex flex-wrap">
                    ${ingredients}
                </div>

                <h3 class="mt-4">Tags :</h3>
                <div class="mb-3">
                    ${tags || "<span>No Tags</span>"}
                </div>

                <a href="${meal.strSource}" target="_blank" class="btn btn-success me-2">Source</a>
                <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">Youtube</a>
            </div>
        </div>
    `;

    document.querySelector(".myBody").innerHTML = cartona;
}
