import React from 'react'
import Button from './Button'
const Main = () => {
  return (
    <>
        <div className='container'>
            <div className='bg-dark rounded p-6 text-center'>
                <h1 className='text-light'>stock prediction portal</h1>
                <p className='text-light'>welcome to the stock predict portal ! 
                    Here we predict the stocks by using Machine learning 
                    techniques . use this for free of cost
                    for first few tries
                </p>
                <Button class='btn btn-outline-info' text='Login'/>

            </div>
          


        </div>
      
    </>
  )
}

export default Main
