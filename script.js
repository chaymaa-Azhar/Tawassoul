
const liste= document.getElementById('liste')
const ajouter = document.getElementById('ajouter')
const nom = document.getElementById('name')
const email = document.getElementById('email')
const formation = document.getElementById('formation')
const supprimer =document.getElementById('supprimer')
const Ubox =document.getElementById('U_box')

function ajouterELement(e){
    e.preventDefault()
     Ubox.hidden=false
     const participant =document.createElement('li')
      participant.innerHTML= ` <input class='box'type='checkbox'><span>${nom.value}</span>
                               <span>${email.value}</span>
                              <span>${formation.value}</span>`
      participant.style.color='black'
      liste.append(participant)
}
ajouter.addEventListener('click',ajouterELement)


supprimer.addEventListener('click',(e)=>{
    const box=document.querySelectorAll('.box')
     box.forEach(checkbox=> {
        if(checkbox.checked===true){
         checkbox.closest('li').remove()
      }
        
    });
   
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
    Ubox.hidden=true
       
})




