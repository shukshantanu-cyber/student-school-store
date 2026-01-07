// DOM elements
const citySelect = document.getElementById("city");
const schoolSelect = document.getElementById("school");
const bookSelect = document.getElementById("book");
const buyButtons = document.querySelectorAll("button");

// Sample data
const schools = {
  "Delhi": ["School A", "School B"],
  "Mumbai": ["School X", "School Y"]
};

const books = {
  "School A": ["Math", "English"],
  "School B": ["Science", "History"],
  "School X": ["Math", "Art"],
  "School Y": ["Music", "Physics"]
};

// City select
if(citySelect){
  citySelect.addEventListener("change", (e)=>{
    const city = e.target.value;
    schoolSelect.innerHTML = "";
    if(schools[city]){
      schools[city].forEach(s=>{
        const opt = document.createElement("option");
        opt.value = s;
        opt.innerText = s;
        schoolSelect.appendChild(opt);
      });
    }
  });
}

// School select
if(schoolSelect){
  schoolSelect.addEventListener("change", (e)=>{
    const school = e.target.value;
    bookSelect.innerHTML = "";
    if(books[school]){
      books[school].forEach(b=>{
        const opt = document.createElement("option");
        opt.value = b;
        opt.innerText = b;
        bookSelect.appendChild(opt);
      });
    }
  });
}

// Buy button click
buyButtons.forEach(btn=>{
  btn.addEventListener("click", ()=>{
    alert("Payment / UPI / Razorpay integration yaha ayega 💰");
  });
});

// AI Chat (GPT placeholder)
function askGPT(question){
  return "GPT response yaha ayega";
}
