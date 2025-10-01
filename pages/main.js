  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Supprimer les styles actifs sur tous les boutons
      tabButtons.forEach((b) => {
        b.classList.remove("text-sky-600", "border-sky-500");
        b.classList.add("text-slate-500");
        b.classList.remove("border-b-2");
      });

      // Cacher tous les contenus
      tabContents.forEach((content) => content.classList.add("hidden"));

      // Activer le bon onglet
      const target = btn.dataset.tab;
      document.getElementById(target).classList.remove("hidden");
      btn.classList.add("text-sky-600", "border-b-2", "border-sky-500");
      btn.classList.remove("text-slate-500");
    });
  });

  // Dark mode toggle

var button = document.getElementById("darkmode")
button.addEventListener("click", darkmode)

function darkmode(){
  const body = document.querySelector("body")
  const header = document.querySelector("header")
  const main = document.querySelector("main")
  const tab = document.querySelectorAll(".tab")
  const titleTab = document.querySelectorAll(".tab > h2")
  const footer = document.querySelector("footer") 
  const moon = document.querySelector(".fa-moon")
  const sun = document.querySelector(".fa-sun")

  body.classList.toggle("bg-slate-950");  
  body.classList.toggle("bg-slate-50");

  header.classList.toggle("text-white")
  header.classList.toggle("text-slate-700")

  header.classList.toggle("bg-slate-900");  
  header.classList.toggle("bg-slate-100");

  button.classList.toggle("border-2")
  button.classList.toggle("border-slate-900")
  
  moon.classList.toggle("bg-transparent")

  sun.classList.toggle("bg-slate-900")
  sun.classList.toggle("text-slate-100")
  sun.classList.toggle("rounded-full")

  main.classList.toggle("text-slate-400")
  main.classList.toggle("text-slate-600")
  
  tab.forEach(t => {
    t.classList.toggle("bg-slate-950");  
    t.classList.toggle("bg-slate-300");    
  })

  titleTab.forEach(tt => {
    tt.classList.toggle("bg-gray-900")
    tt.classList.toggle("bg-slate-350")

    tt.classList.toggle("text-slate-300")
    tt.classList.toggle("text-slate-900")
  })

  footer.classList.toggle("text-white");
  footer.classList.toggle("text-slate-900");
}
 