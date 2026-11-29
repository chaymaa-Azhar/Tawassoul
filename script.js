
const liste= document.getElementById('liste')
const ajouter = document.getElementById('ajouter')
const nom = document.getElementById('name')
const email = document.getElementById('email')
const formation = document.getElementById('formation')
const supprimer =document.getElementById('supprimer')
const Ubox =document.getElementById('U_box')
const errnom = document.getElementById('erreur_nom')
const erremail = document.getElementById('erreur_email')


function ajouterELement(e){
    e.preventDefault()
     Ubox.hidden=false
     mettreAJourCompteurs()
     const nomOk = validerNom(nom.value.trim())
     const emailOk = validerEmail(email.value.trim())
     errnom.textContent = nomOk ? '' : 'Le nom doit contenir au moins 3 lettres'
     erremail.textContent = emailOk ? '' : 'Email invalide (exemple : nom@mail.com)'
     if (!nomOk || !emailOk) return

     const participant =document.createElement('li')
     participant.dataset.nom = nom.value.toLowerCase()
     participant.dataset.formation= formation.value
     participant.dataset.email=email.value
      participant.innerHTML= ` <input class='box'type='checkbox'><span>${nom.value}</span>
                               <span>${email.value}</span>
                              <span>${formation.value}</span>
                              <button class="btn-supprimer" type="button" >Supprimer</button>`
      participant.style.color='black'
      liste.append(participant)

 sauvegarder()
}
ajouter.addEventListener('click',ajouterELement)


supprimer.addEventListener('click',(e)=>{
    const box=document.querySelectorAll('.box')
     box.forEach(checkbox=> {
        if(checkbox.checked===true){
         checkbox.closest('li').remove()
      }
        
    });
    Ubox.hidden=true

sauvegarder()
})

Ubox.addEventListener('click',()=>{
      const box=document.querySelectorAll('.box')
        box.forEach(checkbox=>{
            if(Ubox.checked ===true){
             checkbox.checked = true
             }else{
                checkbox.checked = false
             }
        })
       
})


function validerNom(nom){
    const regex = /^[a-zA-Z\s]{3,}$/
    return regex.test(nom)

    
}
nom.addEventListener('input',()=>{
    errnom.textContent= validerNom(nom.value)? '':'nom doit contenir au moin 3 lettre'})

function validerEmail(email){
    const regex = /^\w+@\w+\.\w+$/
    return regex.test(email)
    
}

email.addEventListener('input',()=>{
   erremail.textContent= validerEmail(email.value)?'':'Email invalide (exemple : nom@mail.com)'

})


const nombre =document.getElementById('nombre_total')
const N_selection=document.getElementById('nombre_selection')
function mettreAJourCompteurs() {
const total = document.querySelectorAll('.box').length
const selection = document.querySelectorAll('.box:checked').length
nombre.textContent = `Total : ${total} `
N_selection.textContent = `Sélectionnés : ${selection}`
}

liste.addEventListener('click', (e) => { //deligation
    if (e.target.classList.contains('box')) {
        mettreAJourCompteurs()
    }
    if(e.target.classList.contains('btn-supprimer')){
        e.target.closest('li').remove()
        mettreAJourCompteurs()
        sauvegarder()
    }

})


const recherche=document.querySelector('#inp_recherche')
recherche.addEventListener('input',(e)=>{
    const a_liste= [...document.querySelectorAll('#liste li')]
    const trouver = a_liste.filter(li=>li.dataset.nom.includes(e.target.value.toLowerCase()))
    a_liste.forEach(li=>li.hidden=true)
    trouver.forEach(li=>li.hidden= false)


})

const buttons= document.querySelector('.button')
buttons.addEventListener('click',(e)=>{
    if(e.target.tagName!='BUTTON')return
    
    const a_liste= [...document.querySelectorAll('#liste li')]
    const trouver=a_liste.filter(li=>li.dataset.formation === e.target.dataset.formation)
    a_liste.forEach(li=>li.hidden=true)
    trouver.forEach(li=>li.hidden=false)
    if(e.target.dataset.formation==='touts' ){
        a_liste.forEach(li=>li.hidden=false)
    }
})



function sauvegarder() {
    localStorage.setItem('liste', liste.innerHTML)
}

function charger() {
    liste.innerHTML = localStorage.getItem('liste') || ''
    mettreAJourCompteurs()
}
charger()