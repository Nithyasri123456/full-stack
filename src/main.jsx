import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'

import Child from './Child.jsx';


function Parent() {

  return (

    <Child name="Nithyasri R" age={20} city="Coimbatore"/>

  );

}


createRoot(document.getElementById('root')).render(

  <StrictMode>

    <Parent />

  </StrictMode>

)