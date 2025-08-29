import React, { Component } from 'react'
export default function Active(props){
    let tasks=props.items// an array which after every sumbit is increasing by one

return(
    
        tasks.map((item,index)=>{
            if (item.status===0){
            return(
                
            <div key={index} className='mt-4'>
        <div className='card'>
            <div className='card-body'>
                <h5 ><input onChange={()=>props.check(item.id)} type="checkbox"></input><span className="ps-4"></span>{item.title}</h5>
            </div>
        </div>
        </div>
            )
            }
        })
        
    
)
}