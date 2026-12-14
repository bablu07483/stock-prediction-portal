import React from 'react'
import Button from './Button';

const Header = () => {
  return (
    <>
        <nav className='navbar container align-items-start'>
            <p className='text-light navbar-brand'>
                stock prediction portal

            </p>
            <div className='ms-auto'>
              <Button class='btn btn-outline-info' text='Login'/>
              <Button class='btn btn-info'text='Register' />
                 
            </div>

        </nav>
      
    </>
  )
}

export default Header;
