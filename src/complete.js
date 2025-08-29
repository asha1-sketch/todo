import React, { Component } from 'react'
export default function Complete(props){
    let tasks=props.items
    let cross=props.handle
return(
    
        tasks.map((item,index)=>{
            if (item.status===1){
            return(
                
            <div key={index} className='mt-4'>
        <div className='card'>
            <div className='card-body'>
                <h5 >{item.title}<span style={{float:"right"}} className='text-danger' onClick={()=>{cross(item.id)}}><a href="#">X</a></span></h5>
            </div>
        </div>
        </div>
            )
            }
        })
        
    
)
}