
function createGridChild(grid,value){
    //clearing grid by removing all child Nodes

    grid.innerHTML = "";

    
    if ((value <0) || (value>100) || (value === undefined)){
        value = 16
    }
  
    
    
    for(let i =0; i<(value*value); i++){
        let box = document.createElement('div');
        box.style.width = `${100/value}%`;
        box.style.height = `${100/value}%`;
        // grid.style.border='none';
        box.classList.add('gridChild');

        
        grid.appendChild(box);
    }
}


function main(){

    
    const grid  = document.querySelector('.grid'); 
    const resetBtn = document.querySelector('.reset');
    const submitBtn = document.querySelector('.submit');
 
    grid.addEventListener('mouseover',(e)=>{
       if( e.target.classList.contains('gridChild')){
        e.target.classList.add('changeColor');
       }
    })

    createGridChild(grid);



    
    
    resetBtn.addEventListener('click',()=>{
        location.reload();
    })
    submitBtn.addEventListener('click',()=>{
        const val = document.querySelector('.userInput').value;
        createGridChild(grid,val)
    })
    
    
    
}
main()