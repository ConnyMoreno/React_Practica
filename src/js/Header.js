import'../Css/Header.css'
function Header({ completed, total}){
  return(
<h1 className='TodoCounter' > {
}
  <span> Has completado {completed} de {total} tareas</span>
  </h1>
 );
 }
 export{Header}

 
  
