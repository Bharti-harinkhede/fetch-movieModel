const cl = console.log
const ShowModalBtn = document.getElementById("showModalBtn");
const closeModal = [...document.querySelectorAll(".closeModal")];
const movieModal = document.getElementById("movieModal");
const backDrop = document.getElementById("backDrop");
const movieContainer = document.getElementById("movieContainer");
const movieForm = document.getElementById("movieForm");
const movieNameCntrl = document.getElementById("movieName");
const movieImgUrlCntrl = document.getElementById("movieImg");
const movieDescriptionCntrl = document.getElementById("movieDescription");
const movieRatingCntrl = document.getElementById("movieRating");
const addMovieBtn = document.getElementById("addMovieBtn");
const updateMovieBtn = document.getElementById("updateMovieBtn");
const loader = document.getElementById("loader")

let BASE_URL = `https://blog-task-43dea-default-rtdb.firebaseio.com`
let MOVIES_URL = `${BASE_URL}/movies.json`

function toggleSpinner(flag){
      if (flag) {
        loader.classList.remove('d-none')
    } else {
        loader.classList.add('d-none')
    }
}

function snackBar(title, icon){
    Swal.fire({
        title,
        icon,
        timer: 1000
    })
}

const setBadge = (rating) => {
        if(rating > 4){
            return "badge-success";
        }else if( rating > 3 && rating <= 4){
             return "badge-warning text-white";
        }else{
            return "badge-danger"
        }
}

function onModalToggle(){
    movieModal.classList.toggle("active");
    backDrop.classList.toggle("active");
    movieForm.reset();
    addMovieBtn.classList.remove("d-none")
    updateMovieBtn.classList.add("d-none")
}

function movieObjToArr (obj){
    let moviesArr = []
    for (const key in obj) {
        obj[key].id = key
        moviesArr.unshift({...obj[key], id : key})
    }
    return moviesArr
}

function fetchAllMovies(){
    toggleSpinner(true)
    fetch(MOVIES_URL, {
        method: "GET",
        body: null,
        headers: {
            Auth : "Token From LS",
            "content-type" : "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {
        cl(data)
        let moviesArr = movieObjToArr(data)
        creatMovieCards(moviesArr)
    })
    .catch(err => snackBar(err, "error"))
    .finally(()=>{
        toggleSpinner(false)
    })
}
fetchAllMovies()

const creatMovieCards = (arr) => {
    let res = "";
    arr.forEach(movie => {
        res += `
        <div class="col-md-3 col-sm-6 mb-5">
            <div class="card movieCard text-white" id="${movie.id}">
                <div class="card-header">
                    <div class="row">
                        <div class="col-10">
                            <h2 class="m-0 text-capitalize">${movie.movieName}</h2>
                        </div>
                        <div class="col-2">
                            <h3 class="m-0">
                                <span class="badge ${setBadge(movie.movieRating)}">${movie.movieRating}</span>
                            </h3>
                        </div>
                    </div>
                </div>
                <div class="card-body p-0">
                    <figure>
                        <img src="${movie.movieImg}" alt="${movie.movieName}">
                        <figcaption>
                            <h5 class="m-0 text-capitalize">${movie.movieName}</h5>
                            <p>${movie.movieDescription}</p>
                        </figcaption>
                    </figure>
                </div>

                <div class="card-footer d-flex justify-content-between">
               <button class="btn btn-sm nfx-sec-btn text-white" onclick="onEdit(this)">EDIT</button>
               <button class="btn btn-sm nfx-pri-btn text-white" onclick="onRemove(this)">REMOVE</button>
                </div>
            </div>
        </div>  `;
    })
    movieContainer.innerHTML = res;
}

function onMovieAdd(eve){
    eve.preventDefault();

    let MOVIE_OBJ = {
        movieName : movieNameCntrl.value,
        movieDescription : movieDescriptionCntrl.value,
        movieRating : movieRatingCntrl.value,
        movieImg : movieImgUrlCntrl.value
    }

    cl(MOVIE_OBJ)
    toggleSpinner(true)
    fetch(MOVIES_URL, {
        method: "POST",
        body: JSON.stringify(MOVIE_OBJ),
        headers: {
            Auth : "Token From LS",
            "content-type" : "application/json"
        }
    })
    .then(res => res.json())
    .then(res => {
        cl(res)
        let col = document.createElement("div")
        col.className = "col-md-3 col-sm-6 mb-5";
        col.innerHTML = `
        
        <div class="card movieCard text-white" id="${res.name}">
                <div class="card-header">
                    <div class="row">
                        <div class="col-10">
                            <h2 class="m-0 text-capitalize">${MOVIE_OBJ.movieName}</h2>
                        </div>
                        <div class="col-2">
                            <h3 class="m-0">
                                <span class="badge ${setBadge(MOVIE_OBJ.movieRating)}">${MOVIE_OBJ.movieRating}</span>
                            </h3>
                        </div>
                    </div>
                </div>
                <div class="card-body p-0">
                    <figure>
                        <img src="${MOVIE_OBJ.movieImg}" alt="${MOVIE_OBJ.movieName}">
                        <figcaption>
                            <h5 class="m-0 text-capitalize">${MOVIE_OBJ.movieName}</h5>
                            <p>${MOVIE_OBJ.movieDescription}</p>
                        </figcaption>
                    </figure>
                </div>

                <div class="card-footer d-flex justify-content-between">
               <button class="btn btn-sm nfx-sec-btn text-white" onclick="onEdit(this)">EDIT</button>
               <button class="btn btn-sm nfx-pri-btn text-white" onclick="onRemove(this)">REMOVE</button>
                </div>
            </div> `;
            movieContainer.prepend(col)
            onModalToggle()
            snackBar(`Movie Cars Created Successfully!!`, "success")
    })
    .catch(err => snackBar(err, "error"))
    .finally(()=>{
        toggleSpinner(false)
    })
}

function onRemove(ele){
Swal.fire({
  title: "Do you want to remove the Blogs?",
  showCancelButton: true,
  confirmButtonText: "Remove it!",
}).then((result) => {
  if (result.isConfirmed) {
  let REMOVE_ID = ele.closest(".card").id
  cl(REMOVE_ID)
  const REMOVE_URL = `${BASE_URL}/movies/${REMOVE_ID}.json`
  toggleSpinner(true)
  fetch(REMOVE_URL, {
    method: "DELETE",
       body: null,
       headers : {
        Auth : "Token From LS",
        "content-type" : "application/json"
       }
  })
  .then(res => {
    return res.json()
  })
  .then(data => {
    cl(data)
    ele.closest(".card").parentElement.remove();
    snackBar(`movie card Removed Successfully!!`, "success")
  })
  .catch(err => {
    cl(err)
    snackBar(`Something Went Wrong While Removig movie card!!`, "error")
  })
  .finally(()=>{
    toggleSpinner(false)
  })
  } 
});
}

function onEdit(ele){
 let EDIT_ID = ele.closest(".card").id
 localStorage.setItem("EDIT_ID", EDIT_ID);

 let EDIT_URL = `${BASE_URL}/movies/${EDIT_ID}.json`;
 toggleSpinner(true)

 fetch(EDIT_URL, {
    method: "GET",
       body: null,
       headers : {
        Auth : "Token From LS",
        "content-type" : "application/json"
       }
  })
  .then(res => res.json())
  .then(data => {
    cl(data)
    onModalToggle()

    movieNameCntrl.value = data.movieName;
    movieDescriptionCntrl.value = data.movieDescription;
    movieImgUrlCntrl.value = data.movieImg;
    movieRatingCntrl.value = data.movieRating;

    updateMovieBtn.classList.remove("d-none")
    addMovieBtn.classList.add("d-none")

  })
  .catch(err => snackBar(err, "error"))
.finally(()=>{
    toggleSpinner(false)
})
}

function onMovieUpdate(){
toggleSpinner(true)
let UPDATE_ID = localStorage.getItem("EDIT_ID");
cl(UPDATE_ID)

const UPDATE_URL = `${BASE_URL}/movies/${UPDATE_ID}.json`;
cl(UPDATE_URL)

let UPDATE_OBJ = {
        movieName : movieNameCntrl.value,
        movieDescription : movieDescriptionCntrl.value,
        movieRating : movieRatingCntrl.value,
        movieImg : movieImgUrlCntrl.value,
        id : UPDATE_ID
}

fetch(UPDATE_URL, {
      method: "PATCH",
       body: JSON.stringify(UPDATE_OBJ),
       headers : {
        Auth : "Token From LS",
        "content-type" : "application/json"
       }
})
.then(res => res.json())
.then(data => {
    cl(data)
    onModalToggle()
    let card = document.getElementById(UPDATE_ID);
    card.innerHTML = `
    <div class="card-header">
                    <div class="row">
                        <div class="col-10">
                            <h2 class="m-0 text-capitalize">${UPDATE_OBJ.movieName}</h2>
                        </div>
                        <div class="col-2">
                            <h3 class="m-0">
                                <span class="badge ${setBadge(UPDATE_OBJ.movieRating)}">${UPDATE_OBJ.movieRating}</span>
                            </h3>
                        </div>
                    </div>
                </div>
                <div class="card-body p-0">
                    <figure>
                        <img src="${UPDATE_OBJ.movieImg}" alt="${UPDATE_OBJ.movieName}">
                        <figcaption>
                            <h5 class="m-0 text-capitalize">${UPDATE_OBJ.movieName}</h5>
                            <p>${UPDATE_OBJ.movieDescription}</p>
                        </figcaption>
                    </figure>
                </div>

                <div class="card-footer d-flex justify-content-between">
               <button class="btn btn-sm nfx-sec-btn text-white" onclick="onEdit(this)">EDIT</button>
               <button class="btn btn-sm nfx-pri-btn text-white" onclick="onRemove(this)">REMOVE</button>
                </div>  `;

                snackBar(`Movie Card Updated Successfully!!`, "success")
})
.catch(err => snackBar(err, "error"))
.finally(()=>{
    toggleSpinner(false)
})
}


ShowModalBtn.addEventListener("click", onModalToggle);
movieForm.addEventListener("submit", onMovieAdd);
closeModal.forEach(btn => {
    btn.addEventListener("click", onModalToggle)
})
updateMovieBtn.addEventListener("click", onMovieUpdate)
